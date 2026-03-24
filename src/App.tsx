/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  BrowserRouter as Router, 
  Routes, 
  Route, 
  Link, 
  useNavigate, 
  useLocation,
  useParams
} from 'react-router-dom';
import { 
  PawPrint, 
  Heart, 
  MessageCircle, 
  User, 
  Search, 
  ArrowRight, 
  ArrowLeft, 
  MapPin, 
  Check, 
  ChevronRight, 
  Settings, 
  Gavel, 
  LayoutDashboard, 
  Share2,
  Bell,
  Quote,
  FileText,
  Handshake,
  CheckCircle2,
  HelpCircle,
  Headset
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';

// --- Types ---

interface Pet {
  id: string;
  name: string;
  age: string;
  breed: string;
  gender: '公猫' | '母猫';
  weight: string;
  location: string;
  image: string;
  tags: string[];
  description: string;
  health: {
    vaccinated: boolean;
    neutered: boolean;
    chipped: boolean;
  };
  gallery: string[];
}

// --- Mock Data ---

const MOCK_PETS: Pet[] = [
  {
    id: '1',
    name: 'Mochi',
    age: '3个月',
    breed: '三花猫',
    gender: '母猫',
    weight: '1.2 公斤',
    location: '德克萨斯州奥斯汀，有机庇护所',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
    tags: ['喜欢抱抱', '活泼好动', '沉稳安静'],
    description: 'Mochi 是个温柔的灵魂，喜欢在洒满阳光的窗台上小憩。她需要一位耐心且懂她无声语言的人。',
    health: { vaccinated: true, neutered: true, chipped: true },
    gallery: [
      'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: '2',
    name: '奥利弗',
    age: '2岁',
    breed: '传统家养短毛猫',
    gender: '公猫',
    weight: '4.2 公斤',
    location: '德克萨斯州奥斯汀，有机庇护所',
    image: 'https://images.unsplash.com/photo-1513245543132-31f507417b26?auto=format&fit=crop&w=800&q=80',
    tags: ['喜欢抱抱', '活泼好动', '沉稳安静'],
    description: '奥利弗是“洒满阳光的午后”的化身。他性格极其温和，喜欢呆在最高的架子上，或者蜷缩在柔软的腿上度过时光。',
    health: { vaccinated: true, neutered: true, chipped: true },
    gallery: [
      'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=800&q=80'
    ]
  },
  {
    id: '3',
    name: '露娜',
    age: '4个月',
    breed: '幼猫',
    gender: '母猫',
    weight: '1.5 公斤',
    location: '德克萨斯州奥斯汀，有机庇护所',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80',
    tags: ['活泼好动'],
    description: '露娜是一只充满活力的小猫，总是准备好玩耍。',
    health: { vaccinated: true, neutered: false, chipped: true },
    gallery: []
  },
  {
    id: '4',
    name: '米洛',
    age: '10岁',
    breed: '老年猫',
    gender: '公猫',
    weight: '5.0 公斤',
    location: '德克萨斯州奥斯汀，有机庇护所',
    image: 'https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=800&q=80',
    tags: ['沉稳安静'],
    description: '米洛是一只非常淡定的老猫，喜欢安静地观察世界。',
    health: { vaccinated: true, neutered: true, chipped: true },
    gallery: []
  },
  {
    id: '5',
    name: '可可',
    age: '1岁',
    breed: '暹罗猫',
    gender: '母猫',
    weight: '3.5 公斤',
    location: '德克萨斯州奥斯汀，有机庇护所',
    image: 'https://images.unsplash.com/photo-1592194996308-7b43878e84a6?auto=format&fit=crop&w=800&q=80',
    tags: ['活泼好动', '喜欢社交'],
    description: '可可是一只非常聪明的暹罗猫，她喜欢和人交流，总是跟在你身后。',
    health: { vaccinated: true, neutered: true, chipped: true },
    gallery: []
  },
  {
    id: '6',
    name: '大白',
    age: '5岁',
    breed: '波斯猫',
    gender: '公猫',
    weight: '6.0 公斤',
    location: '德克萨斯州奥斯汀，有机庇护所',
    image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=800&q=80',
    tags: ['沉稳安静', '高贵'],
    description: '大白是一只优雅的波斯猫，他喜欢安静的环境和柔软的垫子。',
    health: { vaccinated: true, neutered: true, chipped: true },
    gallery: []
  }
];

// --- Components ---

const BottomNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { icon: PawPrint, path: '/home', label: '首页' },
    { icon: Heart, path: '/favorites', label: '收藏' },
    { icon: MessageCircle, path: '/inbox', label: '消息' },
    { icon: User, path: '/profile', label: '我的' }
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-md z-50 flex justify-around items-center px-4 py-3 bg-white/80 dark:bg-stone-950/80 backdrop-blur-2xl rounded-full shadow-xl">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={cn(
              "flex flex-col items-center justify-center transition-all duration-300 active:scale-90 p-2 rounded-full",
              isActive ? "bg-primary text-white shadow-lg shadow-primary/40 scale-110" : "text-on-surface-variant hover:text-primary"
            )}
          >
            <item.icon className={cn("w-6 h-6", isActive && "fill-current")} />
          </button>
        );
      })}
    </nav>
  );
};

const TopBar = ({ title, showBack = true }: { title?: string, showBack?: boolean }) => {
  const navigate = useNavigate();
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(47,47,46,0.05)] flex justify-between items-center px-6 py-4">
      <div className="flex items-center gap-4">
        {showBack && (
          <button 
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-6 h-6 text-primary" />
          </button>
        )}
        {title ? (
          <h1 className="text-xl font-black text-primary-dark tracking-tighter">{title}</h1>
        ) : (
          <div className="flex items-center gap-2">
            <PawPrint className="w-6 h-6 text-primary" />
            <span className="text-xl font-black text-primary-dark tracking-tighter">新浪领养宠物之家</span>
          </div>
        )}
      </div>
    </header>
  );
};

// --- Pages ---

const LandingPage = () => {
  const navigate = useNavigate();
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 px-8 overflow-hidden">
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-60 pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-[30rem] h-[30rem] bg-primary/10 rounded-full blur-3xl opacity-40 pointer-events-none"></div>
      
      <div className="relative z-10 max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-8 order-2 lg:order-1 text-center lg:text-left">
          <div className="flex flex-col gap-4">
            <span className="inline-flex items-center self-center lg:self-start px-4 py-1.5 rounded-full bg-primary/10 text-primary-dark text-xs font-bold tracking-widest uppercase">
              寻找您的灵魂猫咪
            </span>
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold text-on-surface tracking-tight leading-[1.1]">
              遇见您的<br /><span className="text-primary italic">新挚友</span>
            </h1>
            <p className="text-on-surface-variant text-lg md:text-xl max-w-lg mx-auto lg:mx-0 leading-relaxed">
              帮助您发现适合您家庭和生活方式的完美伴侣。每一声喵呜都弥足珍贵。
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 w-full">
            <Link 
              to="/home"
              className="flex-1 bg-primary text-white font-bold py-5 px-8 rounded-full shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
            >
              立即开始
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/login"
              className="flex-1 bg-surface-container text-on-surface font-bold py-5 px-8 rounded-full hover:bg-surface-container/80 transition-all duration-300 active:scale-95 flex items-center justify-center"
            >
              登录
            </Link>
          </div>
        </div>

        <div className="relative order-1 lg:order-2 flex justify-center items-center">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-2xl pointer-events-none"></div>
          <div className="relative w-full max-w-md aspect-[4/5] bg-white rounded-xl shadow-2xl p-4 rotate-2 hover:rotate-0 transition-transform duration-700 overflow-hidden">
            <img 
              className="w-full h-full object-cover rounded-lg" 
              src="https://images.unsplash.com/photo-1548247416-ec66f4900b2e?auto=format&fit=crop&w=800&q=80" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-10 -left-8 bg-white/90 backdrop-blur-md p-5 rounded-lg shadow-xl flex items-center gap-4 -rotate-3 border border-black/5">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary fill-current" />
              </div>
              <div>
                <p className="font-headline font-bold text-on-surface">Mochi，3个月</p>
                <p className="text-xs text-on-surface-variant font-medium uppercase tracking-wider">待领养</p>
              </div>
            </div>
            <div className="absolute top-8 right-8 bg-black/20 backdrop-blur-sm text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium">
              <MapPin className="w-4 h-4" />
              <span>离您很近</span>
            </div>
          </div>
          <div className="absolute -z-10 w-full max-w-md aspect-[4/5] bg-primary/10 rounded-xl -rotate-6 translate-x-4 pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
};

const LoginPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8">
      <header className="mb-12 text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 mx-auto">
          <Heart className="w-10 h-10 text-primary fill-current" />
        </div>
        <h1 className="text-4xl font-black text-on-surface tracking-tight font-headline">欢迎回来</h1>
        <p className="text-on-surface-variant mt-2 font-medium">你的毛茸茸的朋友们想你啦！</p>
      </header>

      <div className="w-full max-w-md space-y-6">
        <form 
          onSubmit={(e) => { e.preventDefault(); navigate('/home'); }}
          className="space-y-6"
        >
          <div className="space-y-4">
            <div className="flex flex-col space-y-2">
              <label className="text-on-surface-variant font-bold text-sm px-4">电子邮箱</label>
              <input 
                className="w-full bg-white border-none rounded-full px-6 py-4 shadow-sm focus:ring-2 focus:ring-primary/20 transition-all" 
                placeholder="hello@purrfectmatch.com" 
                type="email" 
                required
              />
            </div>
            <div className="flex flex-col space-y-2">
              <label className="text-on-surface-variant font-bold text-sm px-4">密码</label>
              <input 
                className="w-full bg-white border-none rounded-full px-6 py-4 shadow-sm focus:ring-2 focus:ring-primary/20 transition-all" 
                placeholder="••••••••" 
                type="password" 
                required
              />
              <div className="flex justify-end px-4">
                <button type="button" className="text-primary-dark font-bold text-sm hover:underline">忘记密码？</button>
              </div>
            </div>
          </div>
          <button 
            type="submit"
            className="w-full py-5 rounded-full bg-primary text-white font-bold text-lg shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
          >
            登录
          </button>
        </form>
      </div>

      <footer className="mt-12 text-center">
        <p className="text-on-surface-variant font-medium">
          还没有账号？ 
          <button onClick={() => navigate('/register')} className="text-primary font-black hover:underline ml-1">立即注册</button>
        </p>
      </footer>
    </div>
  );
};

const RegisterPage = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8">
      <header className="mb-12 text-center">
        <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6 mx-auto">
          <Heart className="w-10 h-10 text-primary fill-current" />
        </div>
        <h1 className="text-4xl font-black text-on-surface tracking-tight font-headline">加入我们的避风港</h1>
      </header>

      <div className="w-full max-w-md space-y-6">
        <div className="space-y-4">
          <div className="flex flex-col space-y-2">
            <input 
              className="w-full bg-white border-none rounded-full px-8 py-4 shadow-sm focus:ring-2 focus:ring-primary/20 transition-all" 
              placeholder="全名" 
              type="text" 
            />
          </div>
          <div className="flex flex-col space-y-2">
            <input 
              className="w-full bg-white border-none rounded-full px-8 py-4 shadow-sm focus:ring-2 focus:ring-primary/20 transition-all" 
              placeholder="电子邮箱" 
              type="email" 
            />
          </div>
          <div className="flex flex-col space-y-2">
            <input 
              className="w-full bg-white border-none rounded-full px-8 py-4 shadow-sm focus:ring-2 focus:ring-primary/20 transition-all" 
              placeholder="创建密码" 
              type="password" 
            />
          </div>
        </div>
        <button 
          onClick={() => navigate('/home')}
          className="w-full py-5 rounded-full bg-primary text-white font-bold text-lg shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
        >
          创建账户
        </button>
      </div>

      <footer className="mt-12 text-center">
        <p className="text-on-surface-variant font-medium">
          已经是大家庭的一员？ 
          <button onClick={() => navigate('/login')} className="text-primary font-black hover:underline ml-1">登录</button>
        </p>
      </footer>
    </div>
  );
};

const HomePage = ({ favorites, toggleFavorite }: { favorites: string[], toggleFavorite: (id: string) => void }) => {
  const navigate = useNavigate();
  return (
    <div className="pb-32">
      <TopBar showBack={false} />
      <main className="pt-24 px-6 max-w-2xl mx-auto">
        <section className="mb-8 bg-white rounded-xl p-8 flex flex-col items-center gap-6 border border-black/5 text-center">
          <h1 className="font-headline font-black text-4xl text-on-surface leading-tight tracking-tight">
            寻找您的 <br /><span className="italic text-primary">梦中喵星人</span>
          </h1>
          <p className="text-on-surface-variant font-light text-lg max-w-md leading-relaxed">
            走进充满阳光的避风港，遇见您一直在等待的伴侣。
          </p>
        </section>

        <section className="grid grid-cols-1 gap-6">
          {MOCK_PETS.map((pet) => (
            <div key={pet.id} className="group bg-white rounded-xl overflow-hidden transition-all duration-500 hover:shadow-lg border border-black/5">
              <div className="relative aspect-video overflow-hidden">
                <img 
                  alt={pet.name} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                  src={pet.image} 
                  referrerPolicy="no-referrer"
                />
                <button 
                  onClick={() => toggleFavorite(pet.id)}
                  className={cn(
                    "absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-md hover:scale-110 active:scale-90 transition-all",
                    favorites.includes(pet.id) ? "text-rose-500" : "text-primary"
                  )}
                >
                  <Heart className={cn("w-5 h-5", favorites.includes(pet.id) && "fill-current")} />
                </button>
                {pet.tags.includes('活跃') && (
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-md">活跃</span>
                  </div>
                )}
              </div>
              <div className="p-5 flex justify-between items-center">
                <div>
                  <h3 className="font-headline font-bold text-xl text-on-surface">{pet.name}</h3>
                  <p className="text-on-surface-variant font-light text-sm tracking-wide">{pet.age} • {pet.breed}</p>
                </div>
                <button 
                  onClick={() => navigate(`/pet/${pet.id}`)}
                  className="bg-primary/10 text-primary px-6 py-2.5 rounded-full text-sm font-bold hover:bg-primary hover:text-white transition-all"
                >
                  了解更多
                </button>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-12 mb-6 flex flex-col items-center">
          <div className="organic-mask-2 bg-primary/5 p-10 max-w-lg relative transition-transform hover:scale-[1.01] duration-500">
            <Quote className="absolute -top-4 -left-2 w-12 h-12 text-primary/10" />
            <p className="font-headline text-xl text-primary-dark text-center italic font-light leading-relaxed relative z-10">
              “在这里找到我们的真命天猫贾斯珀非常顺利。氛围非常积极，整个过程就像魔法一样美好。”
            </p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/40 shadow-sm">
                <img 
                  alt="Sarah" 
                  className="w-full h-full object-cover" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAaG_haBJMc6dZ3i7uFDSKipdqe1KiiXLe2Ws_C4R1AcT4VBm8TN_2ntLz4T1mFc5gIOckV705lx-KcdEtrpuk_DzYo5AU5nCaxU-xY66bRmhdPNojbrotwTmzXjR0jRWGHbqxmEn1GcHIl19wPv5qFU0aQKUaeXCH0EUcbAwzuM-4JxNOtFEK1_oj6yC5zeEv_L65pnJrA7x-w6A2jF0MhFgEDvez8ppEMZ3MoU0DVLILmXaT0AkKKSRFS41VeD5wEd0FiU5zkCBHY" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <p className="font-headline font-black text-on-surface text-sm tracking-tight">萨拉·米切尔</p>
                <p className="text-on-surface-variant font-light text-[10px] uppercase tracking-widest">幸福的领养者</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <BottomNav />
    </div>
  );
};

const PetDetailsPage = ({ favorites, toggleFavorite }: { favorites: string[], toggleFavorite: (id: string) => void }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const pet = MOCK_PETS.find(p => p.id === id);

  if (!pet) return <div>Pet not found</div>;

  const isFavorited = favorites.includes(pet.id);

  return (
    <div className="pb-40">
      <div className="relative h-[480px] w-full overflow-hidden">
        <img alt={pet.name} className="w-full h-full object-cover" src={pet.image} referrerPolicy="no-referrer" />
        <div className="absolute top-6 left-6 z-10">
          <button 
            onClick={() => navigate(-1)}
            className="w-12 h-12 flex items-center justify-center rounded-full bg-white/90 backdrop-blur-md text-on-surface shadow-lg active:scale-95 transition-all"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-surface to-transparent"></div>
      </div>

      <main className="relative -mt-16 bg-surface rounded-t-3xl px-6 pt-12 max-w-4xl mx-auto">
        <div className="flex flex-col gap-6 mb-12">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="font-headline font-black text-6xl text-on-surface tracking-tighter mb-2">{pet.name}</h1>
              <p className="text-on-surface-variant font-medium flex items-center gap-1.5 opacity-80">
                <MapPin className="w-5 h-5 text-primary fill-current" />
                {pet.location}
              </p>
            </div>
            <button 
              onClick={() => toggleFavorite(pet.id)}
              className={cn(
                "w-14 h-14 rounded-full bg-white shadow-xl shadow-primary/10 flex items-center justify-center active:scale-90 transition-transform",
                isFavorited ? "text-rose-500" : "text-primary"
              )}
            >
              <Heart className={cn("w-8 h-8", isFavorited && "fill-current")} />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { label: '年龄', value: pet.age },
              { label: '性别', value: pet.gender },
              { label: '体重', value: pet.weight }
            ].map((stat) => (
              <div key={stat.label} className="bg-white border border-surface-container p-4 rounded-3xl flex flex-col items-center justify-center shadow-sm">
                <span className="text-[10px] uppercase tracking-[0.15em] font-bold text-on-surface-variant mb-1">{stat.label}</span>
                <span className="text-lg font-headline font-bold text-on-surface">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

        <section className="mb-12">
          <h2 className="font-headline text-3xl font-black text-on-surface mb-6 tracking-tight">性格特征</h2>
          <p className="text-on-surface-variant leading-relaxed text-lg mb-8 font-medium opacity-90">
            {pet.description}
          </p>
          <div className="flex flex-wrap gap-3">
            {pet.tags.map((tag) => (
              <span key={tag} className="bg-primary/10 text-primary-dark px-5 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 border border-primary/10">
                <Check className="w-4 h-4" /> {tag}
              </span>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-3xl p-8 shadow-sm border border-surface-container mb-12">
          <h2 className="font-headline text-2xl font-bold text-on-surface mb-8">健康状况</h2>
          <div className="space-y-6">
            {[
              { label: '已接种疫苗', value: pet.health.vaccinated },
              { label: '已绝育', value: pet.health.neutered },
              { label: '已植入芯片', value: pet.health.chipped }
            ].map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center",
                    item.value ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"
                  )}>
                    <Check className="w-6 h-6" />
                  </div>
                  <span className="font-headline font-bold text-on-surface">{item.label}</span>
                </div>
                <span className="text-xs font-black tracking-widest text-on-surface-variant/40">{item.value ? '是' : '否'}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="font-headline text-3xl font-black text-on-surface mb-8 tracking-tight">领养流程</h2>
          <div className="space-y-4">
            {[
              { step: '1. 提交申请', desc: '填写在线表格，开启领养第一步。', icon: FileText, color: 'text-primary' },
              { step: '2. 线下见面', desc: '预约时间，与奥利弗亲密互动。', icon: Handshake, color: 'text-yellow-500' },
              { step: '3. 最后一步', desc: '完成安全审核，带他回家！', icon: CheckCircle2, color: 'text-green-500' }
            ].map((item) => (
              <div key={item.step} className="group bg-surface-container/50 p-6 rounded-3xl flex items-center gap-6 hover:bg-white hover:shadow-xl transition-all duration-300">
                <div className={cn("w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform", item.color)}>
                  <item.icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="font-headline font-bold text-lg text-on-surface">{item.step}</h3>
                  <p className="text-sm text-on-surface-variant">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="grid grid-cols-2 gap-4">
          {pet.gallery.map((img, i) => (
            <div key={i} className={cn("aspect-square rounded-3xl overflow-hidden shadow-lg", i % 2 !== 0 && "translate-y-8")}>
              <img alt={`Gallery ${i}`} className="w-full h-full object-cover" src={img} referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 w-full z-50 px-8 pb-10 pt-6 bg-white/90 backdrop-blur-2xl border-t border-black/5">
        <div className="max-w-xl mx-auto flex items-center gap-5">
          <button 
            onClick={() => navigate(`/apply/${pet.id}`)}
            className="flex-grow h-16 rounded-full bg-primary text-white font-headline font-black text-xl tracking-tight shadow-lg shadow-primary/30 hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            领养我吧
          </button>
        </div>
      </footer>
    </div>
  );
};

const ApplicationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const pet = MOCK_PETS.find(p => p.id === id);

  return (
    <div className="pb-40">
      <TopBar title="领养申请" />
      <main className="pt-28 px-6 max-w-xl mx-auto">
        <section className="mb-14 text-center">
          <div className="relative inline-block mb-6">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-2xl scale-125"></div>
            <img 
              alt={pet?.name} 
              className="relative w-28 h-28 rounded-full object-cover border-4 border-white shadow-xl" 
              src={pet?.image} 
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="font-headline font-extrabold text-3xl text-on-surface tracking-tight mb-3">{pet?.name} 的旅程</h2>
        </section>

        <form className="space-y-16" onSubmit={(e) => { e.preventDefault(); navigate('/progress'); }}>
          <section className="space-y-8">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Heart className="w-6 h-6 fill-current" />
              </div>
              <h3 className="font-headline font-bold text-xl text-on-surface">宠物家长</h3>
            </div>
            <div className="space-y-6">
              <input className="w-full bg-transparent border-b-2 border-surface-container focus:border-primary transition-all px-0 py-4 focus:ring-0 text-lg font-medium" placeholder="全名" defaultValue="Janice Miller" />
              <input className="w-full bg-transparent border-b-2 border-surface-container focus:border-primary transition-all px-0 py-4 focus:ring-0 text-lg font-medium" placeholder="电子邮箱" defaultValue="janice@example.com" />
              <input className="w-full bg-transparent border-b-2 border-surface-container focus:border-primary transition-all px-0 py-4 focus:ring-0 text-lg font-medium" placeholder="您的职业是什么？" />
            </div>
          </section>

          <section className="space-y-8">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <LayoutDashboard className="w-6 h-6" />
              </div>
              <h3 className="font-headline font-bold text-xl text-on-surface">{pet?.name} 未来的家</h3>
            </div>
            <div className="space-y-4">
              <p className="font-headline font-semibold text-sm text-on-surface-variant ml-1">{pet?.name} 将住在哪里？</p>
              <div className="grid grid-cols-1 gap-3">
                {['带花园的独栋房屋', '公寓 / 套房'].map((type) => (
                  <label key={type} className="flex items-center gap-4 p-5 bg-white rounded-2xl cursor-pointer hover:bg-primary/5 transition-all border-2 border-transparent has-[:checked]:border-primary/30">
                    <input className="w-5 h-5 text-primary focus:ring-primary" name="home_type" type="radio" defaultChecked={type === '公寓 / 套房'} />
                    <span className="font-semibold text-on-surface">{type}</span>
                  </label>
                ))}
              </div>
            </div>
          </section>

          <div className="pt-12 flex flex-col items-center gap-8">
            <button className="w-full py-5 px-10 bg-primary text-white rounded-full font-headline font-extrabold text-lg shadow-lg shadow-primary/30 hover:scale-[1.02] active:scale-95 transition-all">
              提交申请
            </button>
            <p className="text-[11px] text-center text-on-surface-variant uppercase tracking-widest font-bold">
              继续操作即表示您同意我们的领养政策
            </p>
          </div>
        </form>
      </main>
      <BottomNav />
    </div>
  );
};

const InboxPage = () => {
  const navigate = useNavigate();
  return (
    <div className="pb-32">
      <TopBar title="收件箱" showBack={false} />
      <main className="pt-24 px-6 max-w-2xl mx-auto space-y-4">
        <div className="mb-8">
          <div className="bg-surface-container rounded-full px-6 py-3 flex items-center gap-3 group focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            <Search className="w-5 h-5 text-on-surface-variant" />
            <input className="bg-transparent border-none focus:ring-0 w-full text-base" placeholder="搜索消息或联系人..." type="text" />
          </div>
        </div>

        <div className="space-y-4">
          {[
            { id: '1', name: '萌宠缘收容所', msg: 'Mochi 的领养申请已经通过初审了！', time: '10:30 AM', unread: true },
            { id: '2', name: '寄养家长 张伟', msg: '请问您什么时候有空来看猫？', time: '昨天', unread: false },
            { id: '3', name: '领养提醒', msg: '您的领养申请已成功提交，正在等待审核中。', time: '昨天', unread: true, system: true }
          ].map((item) => (
            <div 
              key={item.id} 
              onClick={() => navigate(`/chat/${item.id}`)}
              className={cn("group relative p-5 rounded-2xl transition-all duration-300 shadow-sm border border-black/5 cursor-pointer", item.unread ? "bg-white" : "bg-surface-container/50")}
            >
              <div className="flex items-start gap-4">
                <div className="relative">
                  {item.system ? (
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <Bell className="w-8 h-8" />
                    </div>
                  ) : (
                    <img alt="Avatar" className="w-14 h-14 rounded-full object-cover" src={`https://i.pravatar.cc/150?u=${item.name}`} referrerPolicy="no-referrer" />
                  )}
                  {item.unread && <div className="absolute bottom-0 right-0 w-4 h-4 bg-primary border-2 border-white rounded-full"></div>}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="font-bold text-lg text-on-surface">{item.name}</h3>
                    <span className={cn("text-xs font-medium", item.unread ? "text-primary" : "text-on-surface-variant/60")}>{item.time}</span>
                  </div>
                  <p className={cn("text-sm truncate pr-4 leading-relaxed", item.unread ? "text-on-surface font-medium" : "text-on-surface-variant/70")}>
                    {item.msg}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-primary/10 p-8 rounded-2xl flex items-center justify-between overflow-hidden relative">
          <div className="z-10">
            <h4 className="font-headline font-bold text-primary-dark mb-2">领养小贴士</h4>
            <p className="text-primary-dark/80 text-sm max-w-[200px]">及时回复消息能大大提高领养成功的几率哦！</p>
          </div>
          <PawPrint className="absolute -right-4 -bottom-4 w-32 h-32 text-primary/20 rotate-12" />
        </div>
      </main>
      <BottomNav />
    </div>
  );
};

const ProfilePage = () => {
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);
  const hasAdoption = true; // Mock state

  const handleProgressClick = () => {
    if (hasAdoption) {
      navigate('/progress');
    } else {
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    }
  };

  return (
    <div className="pb-32">
      <TopBar title="个人中心" showBack={false} />
      <main className="pt-28 px-8 max-w-2xl mx-auto">
        <section className="flex flex-col items-center text-center mb-12">
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 blur-2xl opacity-20 group-hover:opacity-30 transition-opacity rounded-full"></div>
            <img 
              alt="User" 
              className="w-32 h-32 rounded-full object-cover relative border-4 border-white shadow-xl" 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80" 
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="mt-6 font-headline font-extrabold text-3xl tracking-tight text-on-surface">喵星球居民</h2>
        </section>

        <nav className="space-y-3">
          {[
            { icon: CheckCircle2, label: '领养进度', color: 'text-orange-500', bg: 'bg-orange-50', onClick: handleProgressClick },
            { icon: Heart, label: '我的收藏', color: 'text-rose-400', bg: 'bg-rose-50', onClick: () => navigate('/favorites') },
            { icon: Gavel, label: '领养协议', color: 'text-blue-400', bg: 'bg-blue-50', onClick: () => navigate('/agreement') },
          ].map((item) => (
            <button 
              key={item.label} 
              onClick={item.onClick}
              className="w-full flex items-center justify-between p-5 bg-white rounded-2xl hover:scale-[1.01] transition-all duration-300 group shadow-sm border border-black/5"
            >
              <div className="flex items-center gap-4">
                <div className={cn("w-10 h-10 rounded-full flex items-center justify-center", item.bg, item.color)}>
                  <item.icon className="w-6 h-6" />
                </div>
                <span className="font-headline font-bold text-on-surface">{item.label}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-on-surface-variant/40 group-hover:translate-x-1 transition-transform" />
            </button>
          ))}
        </nav>

        <button 
          onClick={() => navigate('/login')}
          className="w-full mt-10 py-4 font-headline font-bold text-red-500 bg-red-50 rounded-full hover:bg-red-100 active:scale-95 transition-all"
        >
          退出登录
        </button>

        <AnimatePresence>
          {showToast && (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-stone-800 text-white px-6 py-3 rounded-full text-sm font-bold shadow-2xl z-[100]"
            >
              还未领养猫咪，快去领养吧！
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      <BottomNav />
    </div>
  );
};

const FavoritesPage = ({ favorites, toggleFavorite }: { favorites: string[], toggleFavorite: (id: string) => void }) => {
  const navigate = useNavigate();
  const favoritePets = MOCK_PETS.filter(pet => favorites.includes(pet.id));

  return (
    <div className="pb-32">
      <TopBar title="心动瞬间" showBack={false} />
      <main className="pt-24 px-6 max-w-2xl mx-auto">
        <section className="mb-8">
          <p className="text-on-surface-variant font-medium">您关注的所有可爱小生命都在这里</p>
        </section>

        {favoritePets.length > 0 ? (
          <div className="grid grid-cols-2 gap-4">
            {favoritePets.map((pet) => (
              <div 
                key={pet.id} 
                onClick={() => navigate(`/pet/${pet.id}`)}
                className="group relative flex flex-col bg-white rounded-2xl overflow-hidden shadow-sm transition-transform duration-300 hover:scale-[1.02] cursor-pointer"
              >
                <div className="aspect-square overflow-hidden relative">
                  <img alt={pet.name} className="w-full h-full object-cover" src={pet.image} referrerPolicy="no-referrer" />
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(pet.id);
                    }}
                    className="absolute top-3 right-3 bg-white/90 backdrop-blur-md p-2 rounded-full text-rose-500 shadow-sm"
                  >
                    <Heart className="w-5 h-5 fill-current" />
                  </button>
                </div>
                <div className="p-4">
                  <h3 className="font-headline font-bold text-lg text-on-surface">{pet.name}</h3>
                  <p className="text-sm text-on-surface-variant">{pet.age} • {pet.breed}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Heart className="w-16 h-16 text-surface-container mb-4" />
            <p className="text-on-surface-variant font-medium">暂无收藏的猫咪</p>
            <button 
              onClick={() => navigate('/home')}
              className="mt-6 text-primary font-bold hover:underline"
            >
              去首页看看吧
            </button>
          </div>
        )}
      </main>
      <BottomNav />
    </div>
  );
};

const AdoptionAgreementPage = () => {
  const navigate = useNavigate();
  return (
    <div className="pb-32">
      <TopBar title="领养协议" />
      <main className="pt-24 px-8 max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-black/5 space-y-6">
          <h2 className="font-headline text-2xl font-black text-on-surface text-center mb-8 underline decoration-primary decoration-4 underline-offset-8">宠物领养协议</h2>
          
          <section className="space-y-4">
            <h3 className="font-bold text-lg text-primary">一、领养人承诺</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm">
              1. 领养人承诺为宠物提供安全、舒适的居住环境，并保证其充足的食物和清洁的饮水。<br/>
              2. 领养人承诺定期为宠物进行免疫接种、驱虫，并在宠物生病时及时提供医疗救治。<br/>
              3. 领养人承诺不遗弃、不虐待宠物，不将其转赠或出售给他人。
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="font-bold text-lg text-primary">二、居住环境要求</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm">
              1. 领养人需确保居住环境已安装防盗窗或防护网，防止宠物意外坠落。<br/>
              2. 领养人需获得同住家人或房东的同意，确保宠物不会因环境变动而被驱逐。
            </p>
          </section>

          <section className="space-y-4">
            <h3 className="font-bold text-lg text-primary">三、回访与监督</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm">
              1. 领养人同意在领养后的前三个月内，配合志愿者进行定期的线上或线下回访。<br/>
              2. 如发现领养人违反本协议，送养方有权收回宠物。
            </p>
          </section>

          <div className="pt-8 border-t border-black/5">
            <p className="text-[10px] text-on-surface-variant text-center italic">
              * 点击“提交申请”即视为您已阅读并同意以上所有条款。
            </p>
          </div>
        </div>
      </main>
      <BottomNav />
    </div>
  );
};

const ChatPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  
  const chatData = {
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
  
  const chat = chatData[id as keyof typeof chatData] || { name: '未知联系人', avatar: '', messages: [] };

  const handleSend = () => {
    if (!message.trim()) return;
    // In a real app, we'd update the messages list here
    setMessage('');
  };

  return (
    <div className="h-screen flex flex-col bg-surface">
      <header className="bg-white/80 backdrop-blur-xl px-6 py-4 flex items-center gap-4 border-b border-black/5">
        <button onClick={() => navigate(-1)} className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-primary/10 transition-all">
          <ArrowLeft className="w-6 h-6 text-primary" />
        </button>
        <div className="flex items-center gap-3">
          {chat.avatar ? (
            <img src={chat.avatar} alt={chat.name} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Bell className="w-6 h-6" />
            </div>
          )}
          <h2 className="font-bold text-lg">{chat.name}</h2>
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-6">
        <div className="flex justify-center">
          <span className="bg-stone-200 text-stone-500 text-[10px] px-3 py-1 rounded-full font-bold uppercase tracking-widest">今天</span>
        </div>
        
        {chat.messages.map((msg, idx) => (
          <div key={idx} className={cn("flex items-start gap-4", msg.type === 'sent' && "flex-row-reverse")}>
            {msg.type === 'received' && (
              chat.avatar ? (
                <img src={chat.avatar} alt={chat.name} className="w-10 h-10 rounded-full object-cover" referrerPolicy="no-referrer" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <Bell className="w-6 h-6" />
                </div>
              )
            )}
            {msg.type === 'sent' && (
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xs">ME</div>
            )}
            <div className={cn(
              "p-4 rounded-2xl shadow-sm border max-w-[80%]",
              msg.type === 'received' ? "bg-white rounded-tl-none border-black/5" : "bg-primary text-white rounded-tr-none border-transparent shadow-primary/20"
            )}>
              <p className="text-sm leading-relaxed">{msg.text}</p>
              <p className={cn("text-[10px] mt-1 text-right opacity-60", msg.type === 'sent' && "text-white")}>{msg.time}</p>
            </div>
          </div>
        ))}
      </main>

      <footer className="bg-white p-6 border-t border-black/5">
        <div className="flex items-center gap-4">
          <input 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="flex-1 bg-surface-container border-none rounded-full px-6 py-4 focus:ring-2 focus:ring-primary/20 transition-all" 
            placeholder="输入消息..." 
            type="text"
          />
          <button 
            onClick={handleSend}
            className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/30 active:scale-90 transition-all"
          >
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </footer>
    </div>
  );
};

const ProgressPage = () => {
  return (
    <div className="pb-32">
      <TopBar title="领养进度追踪" />
      <main className="pt-24 px-8 max-w-2xl mx-auto">
        <section className="mb-12">
          <div className="flex items-center gap-6 mb-8">
            <div className="relative">
              <div className="w-24 h-24 rounded-xl overflow-hidden shadow-lg border-4 border-white">
                <img alt="Mochi" className="w-full h-full object-cover" src={MOCK_PETS[0].image} referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-2 -right-2 bg-primary text-white p-2 rounded-full shadow-md">
                <Heart className="w-4 h-4 fill-current" />
              </div>
            </div>
            <div>
              <h2 className="font-headline text-2xl font-bold tracking-tight text-on-surface mb-1">正在领养: Mochi</h2>
              <p className="text-on-surface-variant text-sm">申请编号: #AD-20231024</p>
              <div className="mt-2 inline-flex items-center px-3 py-1 bg-primary/10 text-primary-dark rounded-full text-xs font-medium">
                进度: 资料审核中
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-br from-primary-dark to-primary text-white shadow-xl relative overflow-hidden group">
            <div className="relative z-10">
              <p className="text-sm opacity-90 mb-1">给领养人的一句话</p>
              <h3 className="text-lg font-bold leading-snug">"每一个生命都值得温柔以待，感谢您开启这段爱心旅程。"</h3>
            </div>
            <PawPrint className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 rotate-12" />
          </div>
        </section>

        <section className="space-y-4">
          {[
            { title: '提交申请', date: '2023.10.24', desc: '您的领养申请已成功提交，我们的志愿者将尽快查看您的详细资料。', status: 'completed', icon: Check },
            { title: '资料审核中', date: '进行中', desc: '审核预计需要 1-3 个工作日。请确保您的通讯设备畅通，以便我们联系您。', status: 'active', icon: Search },
            { title: '视频面试安排', date: '', desc: '审核通过后，我们将邀请您参与一个简短的视频通话，了解您的居住环境。', status: 'future', icon: MessageCircle },
            { title: '实地考察', date: '', desc: '志愿者将预约上门回访，共同确认家中安全措施（如防盗窗）是否完备。', status: 'future', icon: MapPin }
          ].map((item, i) => (
            <div key={i} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center shadow-md z-10",
                  item.status === 'completed' ? "bg-primary text-white" : 
                  item.status === 'active' ? "bg-primary ring-4 ring-primary/20 text-white" : 
                  "bg-surface-container text-on-surface-variant/40 border border-surface-container"
                )}>
                  <item.icon className="w-5 h-5" />
                </div>
                {i < 3 && <div className={cn("w-0.5 h-full -mt-1", item.status === 'completed' ? "bg-primary" : "bg-surface-container")} />}
              </div>
              <div className={cn("flex-1 pb-8", item.status === 'future' && "opacity-60")}>
                <div className={cn(
                  "p-5 rounded-lg shadow-sm border transition-colors",
                  item.status === 'active' ? "bg-white border-l-4 border-l-primary shadow-md" : "bg-white border-surface-container"
                )}>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-on-surface">{item.title}</h4>
                    <span className="text-xs text-on-surface-variant/60">{item.date}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
                  {item.status === 'active' && (
                    <button className="w-full mt-4 py-2 bg-surface-container text-primary text-xs font-bold rounded-full flex items-center justify-center gap-2">
                      <HelpCircle className="w-4 h-4" /> 了解审核细节
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-12 p-8 rounded-xl bg-surface-container text-center">
          <h4 className="font-headline text-lg font-bold mb-2">遇到问题？</h4>
          <p className="text-sm text-on-surface-variant mb-6">如果您对审核进度有疑问，可以随时联系我们的领养专员。</p>
          <button className="px-8 py-3 bg-primary text-white font-bold rounded-full shadow-lg shadow-primary/30 hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto">
            <Headset className="w-5 h-5" /> 联系客服
          </button>
        </section>
      </main>
      <BottomNav />
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [favorites, setFavorites] = useState<string[]>(['1']); // Default some favorites

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fid => fid !== id) : [...prev, id]
    );
  };

  return (
    <Router>
      <div className="min-h-screen bg-surface selection:bg-primary/20">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/home" element={<HomePage favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/pet/:id" element={<PetDetailsPage favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/apply/:id" element={<ApplicationPage />} />
          <Route path="/inbox" element={<InboxPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/favorites" element={<FavoritesPage favorites={favorites} toggleFavorite={toggleFavorite} />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/chat/:id" element={<ChatPage />} />
          <Route path="/agreement" element={<AdoptionAgreementPage />} />
        </Routes>
      </div>
    </Router>
  );
}
