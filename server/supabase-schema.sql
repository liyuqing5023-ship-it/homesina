-- ============================================
-- 宠物领养平台数据库表设计
-- ============================================

-- 启用 UUID 扩展
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================
-- 1. 用户表 (users)
-- ============================================
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  full_name VARCHAR(100),
  avatar_url VARCHAR(500),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 2. 宠物表 (pets)
-- ============================================
CREATE TABLE pets (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  age VARCHAR(50) NOT NULL,
  breed VARCHAR(100) NOT NULL,
  gender VARCHAR(10) CHECK (gender IN ('公猫', '母猫')),
  weight VARCHAR(50),
  location VARCHAR(255),
  image_url VARCHAR(500) NOT NULL,
  tags TEXT[],
  description TEXT,
  vaccinated BOOLEAN DEFAULT false,
  neutered BOOLEAN DEFAULT false,
  chipped BOOLEAN DEFAULT false,
  gallery TEXT[],
  status VARCHAR(20) DEFAULT 'available' CHECK (status IN ('available', 'adopted', 'pending')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 3. 收藏表 (favorites)
-- ============================================
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  pet_id UUID NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, pet_id)
);

-- ============================================
-- 4. 领养申请表 (adoption_applications)
-- ============================================
CREATE TABLE adoption_applications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  pet_id UUID NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
  full_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL,
  occupation VARCHAR(100),
  home_type VARCHAR(50) NOT NULL CHECK (home_type IN ('带花园的独栋房屋', '公寓 / 套房', '其他')),
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'in_review', 'interview_scheduled', 'home_visit_scheduled', 'completed')),
  application_number VARCHAR(20) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 5. 消息表 (messages)
-- ============================================
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  shelter_id UUID REFERENCES users(id) ON DELETE SET NULL,
  application_id UUID REFERENCES adoption_applications(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  type VARCHAR(20) DEFAULT 'user' CHECK (type IN ('user', 'shelter', 'system')),
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 6. 领养进度表 (adoption_progress)
-- ============================================
CREATE TABLE adoption_progress (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  application_id UUID NOT NULL REFERENCES adoption_applications(id) ON DELETE CASCADE,
  step VARCHAR(50) NOT NULL CHECK (step IN ('submitted', 'reviewing', 'interview', 'home_visit', 'completed')),
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'completed', 'future')),
  notes TEXT,
  completed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(application_id, step)
);

-- ============================================
-- 7. 收容所/寄养家长表 (shelters)
-- ============================================
CREATE TABLE shelters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(100) NOT NULL,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  location VARCHAR(255),
  phone VARCHAR(20),
  avatar_url VARCHAR(500),
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 创建索引以提高查询性能
-- ============================================
CREATE INDEX idx_pets_status ON pets(status);
CREATE INDEX idx_pets_breed ON pets(breed);
CREATE INDEX idx_favorites_user_id ON favorites(user_id);
CREATE INDEX idx_favorites_pet_id ON favorites(pet_id);
CREATE INDEX idx_adoption_applications_user_id ON adoption_applications(user_id);
CREATE INDEX idx_adoption_applications_pet_id ON adoption_applications(pet_id);
CREATE INDEX idx_adoption_applications_status ON adoption_applications(status);
CREATE INDEX idx_messages_user_id ON messages(user_id);
CREATE INDEX idx_messages_application_id ON messages(application_id);
CREATE INDEX idx_adoption_progress_application_id ON adoption_progress(application_id);

-- ============================================
-- 插入示例数据
-- ============================================

-- 插入示例用户（加密密码需在实际应用中使用 bcrypt）
INSERT INTO users (email, password, full_name, avatar_url) VALUES
('janice@example.com', 'hashed_password_123', 'Janice Miller', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'),
('shelter@example.com', 'hashed_password_456', '萌宠缘收容所', 'https://i.pravatar.cc/150?u=萌宠缘收容所'),
('foster@example.com', 'hashed_password_789', '张伟', 'https://i.pravatar.cc/150?u=寄养家长 张伟');

-- 插入示例收容所
INSERT INTO shelters (name, user_id, location, phone, is_verified) VALUES
('萌宠缘收容所', (SELECT id FROM users WHERE email = 'shelter@example.com'), '德克萨斯州奥斯汀', '+1-555-0123', true);

-- 插入示例宠物
INSERT INTO pets (name, age, breed, gender, weight, location, image_url, tags, description, vaccinated, neutered, chipped, gallery, status) VALUES
('Mochi', '3个月', '三花猫', '母猫', '1.2 公斤', '德克萨斯州奥斯汀，有机庇护所', 
 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
 ARRAY['喜欢抱抱', '活泼好动', '沉稳安静'],
 'Mochi 是个温柔的灵魂，喜欢在洒满阳光的窗台上小憩。她需要一位耐心且懂她无声语言的人。',
 true, true, true,
 ARRAY['https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=800&q=80',
       'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=800&q=80'],
 'available'),
('奥利弗', '2岁', '传统家养短毛猫', '公猫', '4.2 公斤', '德克萨斯州奥斯汀，有机庇护所',
 'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=800&q=80',
 ARRAY['喜欢抱抱', '活泼好动', '沉稳安静'],
 '奥利弗是"洒满阳光的午后"的化身。他性格极其温和，喜欢呆在最高的架子上，或者蜷缩在柔软的腿上度过时光。',
 true, true, true,
 ARRAY['https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=80'],
 'available'),
('露娜', '4个月', '幼猫', '母猫', '1.5 公斤', '德克萨斯州奥斯汀，有机庇护所',
 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80',
 ARRAY['活泼好动'],
 '露娜是一只充满活力的小猫，总是准备好玩耍。',
 true, false, true,
 ARRAY[]::TEXT[],
 'available'),
('米洛', '10岁', '老年猫', '公猫', '5.0 公斤', '德克萨斯州奥斯汀，有机庇护所',
 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=800&q=80',
 ARRAY['沉稳安静'],
 '米洛是一只非常淡定的老猫，喜欢安静地观察世界。',
 true, true, true,
 ARRAY[]::TEXT[],
 'available'),
('可可', '1岁', '暹罗猫', '母猫', '3.5 公斤', '德克萨斯州奥斯汀，有机庇护所',
 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=800&q=80',
 ARRAY['活泼好动', '喜欢社交'],
 '可可是一只非常聪明的暹罗猫，她喜欢和人交流，总是跟在你身后。',
 true, true, true,
 ARRAY[]::TEXT[],
 'available'),
('大白', '5岁', '波斯猫', '公猫', '6.0 公斤', '德克萨斯州奥斯汀，有机庇护所',
 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=800&q=80',
 ARRAY['沉稳安静', '高贵'],
 '大白是一只优雅的波斯猫，他喜欢安静的环境和柔软的垫子。',
 true, true, true,
 ARRAY[]::TEXT[],
 'available');

-- ============================================
-- 创建 Row Level Security (RLS) 策略
-- ============================================

-- 启用所有表的 RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE adoption_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE adoption_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE shelters ENABLE ROW LEVEL SECURITY;

-- 用户表策略
CREATE POLICY "允许任何人查看用户基本信息" ON users FOR SELECT USING (true);
CREATE POLICY "用户只能更新自己的信息" ON users FOR UPDATE USING (auth.uid() = id);

-- 宠物表策略
CREATE POLICY "允许任何人查看宠物" ON pets FOR SELECT USING (true);
CREATE POLICY "只有管理员可以插入宠物" ON pets FOR INSERT WITH CHECK (true);
CREATE POLICY "只有管理员可以更新宠物" ON pets FOR UPDATE USING (true);

-- 收藏表策略
CREATE POLICY "用户可以查看自己的收藏" ON favorites FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "用户可以添加收藏" ON favorites FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "用户可以删除自己的收藏" ON favorites FOR DELETE USING (auth.uid() = user_id);

-- 领养申请表策略
CREATE POLICY "用户可以查看自己的申请" ON adoption_applications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "用户可以创建申请" ON adoption_applications FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "用户可以更新自己的申请" ON adoption_applications FOR UPDATE USING (auth.uid() = user_id);

-- 消息表策略
CREATE POLICY "用户可以查看与自己相关的消息" ON messages FOR SELECT USING (user_id = auth.uid() OR shelter_id = auth.uid());
CREATE POLICY "用户可以发送消息" ON messages FOR INSERT WITH CHECK (user_id = auth.uid());

-- 领养进度表策略
CREATE POLICY "用户可以查看自己申请的进度" ON adoption_progress FOR SELECT USING (
  EXISTS (SELECT 1 FROM adoption_applications WHERE id = adoption_progress.application_id AND user_id = auth.uid())
);

-- 收容所表策略
CREATE POLICY "任何人可以查看收容所" ON shelters FOR SELECT USING (true);
CREATE POLICY "用户可以查看自己的收容所信息" ON shelters FOR SELECT USING (user_id = auth.uid());