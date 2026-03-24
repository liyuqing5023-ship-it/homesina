import express from 'express';
import cors from 'cors';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Supabase 客户端配置
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseKey) {
  console.error('❌ 缺少 Supabase 环境变量，请检查 .env 文件');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

// 中间件
app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));
app.use(express.json());

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Pet Adoption API is running' });
});

// ============================================
// 宠物相关 API
// ============================================

// 获取所有宠物列表
app.get('/api/pets', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('pets')
      .select('*')
      .eq('status', 'available')
      .order('created_at', { ascending: false });

    if (error) throw error;

    // 转换数据格式以匹配前端
    const pets = data.map(pet => ({
      id: pet.id,
      name: pet.name,
      age: pet.age,
      breed: pet.breed,
      gender: pet.gender,
      weight: pet.weight,
      location: pet.location,
      image: pet.image_url,
      tags: pet.tags || [],
      description: pet.description,
      health: {
        vaccinated: pet.vaccinated,
        neutered: pet.neutered,
        chipped: pet.chipped
      },
      gallery: pet.gallery || []
    }));

    res.json(pets);
  } catch (error: any) {
    console.error('获取宠物列表失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// 获取单个宠物详情
app.get('/api/pets/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('pets')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;

    const pet = {
      id: data.id,
      name: data.name,
      age: data.age,
      breed: data.breed,
      gender: data.gender,
      weight: data.weight,
      location: data.location,
      image: data.image_url,
      tags: data.tags || [],
      description: data.description,
      health: {
        vaccinated: data.vaccinated,
        neutered: data.neutered,
        chipped: data.chipped
      },
      gallery: data.gallery || []
    };

    res.json(pet);
  } catch (error: any) {
    console.error('获取宠物详情失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// 用户相关 API
// ============================================

// 用户登录
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();

    if (error || !data) {
      return res.status(401).json({ error: '邮箱或密码错误' });
    }

    // 注意：实际应用中应该使用 bcrypt 比较密码
    // 这里简化处理，实际应用需要添加密码加密
    res.json({
      user: {
        id: data.id,
        email: data.email,
        full_name: data.full_name,
        avatar_url: data.avatar_url
      }
    });
  } catch (error: any) {
    console.error('登录失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// 用户注册
app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, full_name } = req.body;

    // 检查邮箱是否已存在
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    if (existingUser) {
      return res.status(400).json({ error: '该邮箱已被注册' });
    }

    // 注意：实际应用中应该使用 bcrypt 加密密码
    const hashedPassword = password; // 简化处理

    const { data, error } = await supabase
      .from('users')
      .insert({
        email,
        password: hashedPassword,
        full_name
      })
      .select()
      .single();

    if (error) throw error;

    res.json({
      user: {
        id: data.id,
        email: data.email,
        full_name: data.full_name
      }
    });
  } catch (error: any) {
    console.error('注册失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// 获取用户信息
app.get('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;

    res.json(data);
  } catch (error: any) {
    console.error('获取用户信息失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// 收藏相关 API
// ============================================

// 获取用户收藏列表
app.get('/api/favorites/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const { data, error } = await supabase
      .from('favorites')
      .select('pet_id')
      .eq('user_id', userId);

    if (error) throw error;

    const favoriteIds = data.map(f => f.pet_id);
    res.json(favoriteIds);
  } catch (error: any) {
    console.error('获取收藏列表失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// 添加收藏
app.post('/api/favorites', async (req, res) => {
  try {
    const { user_id, pet_id } = req.body;

    const { data, error } = await supabase
      .from('favorites')
      .insert({
        user_id,
        pet_id
      })
      .select()
      .single();

    if (error) throw error;

    res.json(data);
  } catch (error: any) {
    console.error('添加收藏失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// 取消收藏
app.delete('/api/favorites', async (req, res) => {
  try {
    const { user_id, pet_id } = req.body;

    const { error } = await supabase
      .from('favorites')
      .delete()
      .eq('user_id', user_id)
      .eq('pet_id', pet_id);

    if (error) throw error;

    res.json({ success: true });
  } catch (error: any) {
    console.error('取消收藏失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// 获取收藏的宠物详情
app.get('/api/favorites-pets/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const { data, error } = await supabase
      .from('favorites')
      .select(`
        pet_id,
        pets (
          id,
          name,
          age,
          breed,
          gender,
          weight,
          location,
          image_url,
          tags,
          description,
          vaccinated,
          neutered,
          chipped,
          gallery
        )
      `)
      .eq('user_id', userId);

    if (error) throw error;

    const pets = data
      .filter(f => f.pets)
      .map(f => ({
        id: f.pets.id,
        name: f.pets.name,
        age: f.pets.age,
        breed: f.pets.breed,
        gender: f.pets.gender,
        weight: f.pets.weight,
        location: f.pets.location,
        image: f.pets.image_url,
        tags: f.pets.tags || [],
        description: f.pets.description,
        health: {
          vaccinated: f.pets.vaccinated,
          neutered: f.pets.neutered,
          chipped: f.pets.chipped
        },
        gallery: f.pets.gallery || []
      }));

    res.json(pets);
  } catch (error: any) {
    console.error('获取收藏宠物详情失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// 领养申请相关 API
// ============================================

// 创建领养申请
app.post('/api/applications', async (req, res) => {
  try {
    const { user_id, pet_id, full_name, email, occupation, home_type } = req.body;

    // 生成申请编号
    const applicationNumber = `AD-${new Date().getFullYear()}${String(Math.floor(Math.random() * 10000)).padStart(4, '0')}`;

    const { data, error } = await supabase
      .from('adoption_applications')
      .insert({
        user_id,
        pet_id,
        full_name,
        email,
        occupation,
        home_type,
        application_number: applicationNumber
      })
      .select()
      .single();

    if (error) throw error;

    // 创建初始进度记录
    await supabase.from('adoption_progress').insert([
      { application_id: data.id, step: 'submitted', status: 'completed' },
      { application_id: data.id, step: 'reviewing', status: 'active' },
      { application_id: data.id, step: 'interview', status: 'future' },
      { application_id: data.id, step: 'home_visit', status: 'future' },
      { application_id: data.id, step: 'completed', status: 'future' }
    ]);

    res.json(data);
  } catch (error: any) {
    console.error('创建领养申请失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// 获取用户的领养申请
app.get('/api/applications/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    const { data, error } = await supabase
      .from('adoption_applications')
      .select(`
        *,
        pets (
          id,
          name,
          image_url,
          breed,
          age
        )
      `)
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1);

    if (error) throw error;

    res.json(data[0] || null);
  } catch (error: any) {
    console.error('获取领养申请失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// 获取申请进度
app.get('/api/applications/:applicationId/progress', async (req, res) => {
  try {
    const { applicationId } = req.params;

    const { data, error } = await supabase
      .from('adoption_progress')
      .select('*')
      .eq('application_id', applicationId)
      .order('created_at', { ascending: true });

    if (error) throw error;

    res.json(data);
  } catch (error: any) {
    console.error('获取申请进度失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// 消息相关 API
// ============================================

// 获取用户的收件箱
app.get('/api/messages/:userId', async (req, res) => {
  try {
    const { userId } = req.params;

    // 获取用户相关的所有消息
    const { data: messages, error } = await supabase
      .from('messages')
      .select(`
        *,
        shelters (
          id,
          name,
          avatar_url
        )
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;

    // 简化返回格式，模拟前端需要的聊天列表
    const conversations = [
      {
        id: '1',
        name: '萌宠缘收容所',
        msg: 'Mochi 的领养申请已经通过初审了！',
        time: '10:30 AM',
        unread: true,
        system: false
      },
      {
        id: '2',
        name: '寄养家长 张伟',
        msg: '请问您什么时候有空来看猫？',
        time: '昨天',
        unread: false,
        system: false
      },
      {
        id: '3',
        name: '领养提醒',
        msg: '您的领养申请已成功提交，正在等待审核中。',
        time: '昨天',
        unread: true,
        system: true
      }
    ];

    res.json(conversations);
  } catch (error: any) {
    console.error('获取消息失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// 获取与特定联系人的聊天记录
app.get('/api/messages/chat/:userId/:contactId', async (req, res) => {
  try {
    const { userId, contactId } = req.params;

    // 模拟聊天数据
    const chatData: Record<string, any> = {
      '1': {
        name: '萌宠缘收容所',
        avatar: 'https://i.pravatar.cc/150?u=萌宠缘收容所',
        messages: [
          { type: 'received', text: '你好！关于 Mochi 的领养申请，我们已经收到了。资料审核通过后我们会通知你进行视频面试。', time: '10:30 AM' },
          { type: 'sent', text: '好的，非常感谢！我会随时关注消息的。', time: '10:32 AM' }
        ]
      },
      '2': {
        name: '寄养家长 张伟',
        avatar: 'https://i.pravatar.cc/150?u=寄养家长 张伟',
        messages: [
          { type: 'received', text: '你好，我是奥利弗的寄养家长。请问您什么时候有空来看猫？', time: '昨天' }
        ]
      },
      '3': {
        name: '领养提醒',
        avatar: '',
        messages: [
          { type: 'received', text: '您的领养申请已成功提交，正在等待审核中。如有进展我们会第一时间通知您。', time: '昨天' }
        ]
      }
    };

    const chat = chatData[contactId] || { name: '未知联系人', avatar: '', messages: [] };
    res.json(chat);
  } catch (error: any) {
    console.error('获取聊天记录失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// 发送消息
app.post('/api/messages', async (req, res) => {
  try {
    const { user_id, content, type, application_id } = req.body;

    const { data, error } = await supabase
      .from('messages')
      .insert({
        user_id,
        content,
        type: type || 'user',
        application_id
      })
      .select()
      .single();

    if (error) throw error;

    res.json(data);
  } catch (error: any) {
    console.error('发送消息失败:', error);
    res.status(500).json({ error: error.message });
  }
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 服务器运行在 http://localhost:${PORT}`);
  console.log(`📦 API 基础路径: http://localhost:${PORT}/api`);
});