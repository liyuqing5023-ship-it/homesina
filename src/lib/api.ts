// API 配置和工具函数
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// 模拟当前用户ID（实际应用中应从认证系统获取）
export const CURRENT_USER_ID = 'mock-user-id';

// 通用请求函数
async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  const response = await fetch(url, { ...defaultOptions, ...options });

  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: '请求失败' }));
    throw new Error(error.error || error.message || 'API 请求失败');
  }

  return response.json();
}

// ============================================
// 宠物相关 API
// ============================================

export interface Pet {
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

export async function getPets(): Promise<Pet[]> {
  return request<Pet[]>('/pets');
}

export async function getPet(id: string): Promise<Pet> {
  return request<Pet>(`/pets/${id}`);
}

// ============================================
// 用户认证 API
// ============================================

export interface User {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
}

export async function login(email: string, password: string): Promise<{ user: User }> {
  return request<{ user: User }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export async function register(email: string, password: string, full_name: string): Promise<{ user: User }> {
  return request<{ user: User }>('/auth/register', {
    method: 'POST',
    body: JSON.stringify({ email, password, full_name }),
  });
}

export async function getUser(id: string): Promise<User> {
  return request<User>(`/users/${id}`);
}

// ============================================
// 收藏相关 API
// ============================================

export async function getFavorites(userId: string): Promise<string[]> {
  return request<string[]>(`/favorites/${userId}`);
}

export async function addFavorite(userId: string, petId: string): Promise<any> {
  return request('/favorites', {
    method: 'POST',
    body: JSON.stringify({ user_id: userId, pet_id: petId }),
  });
}

export async function removeFavorite(userId: string, petId: string): Promise<any> {
  return request('/favorites', {
    method: 'DELETE',
    body: JSON.stringify({ user_id: userId, pet_id: petId }),
  });
}

export async function getFavoritePets(userId: string): Promise<Pet[]> {
  return request<Pet[]>(`/favorites-pets/${userId}`);
}

// ============================================
// 领养申请 API
// ============================================

export interface AdoptionApplication {
  id: string;
  user_id: string;
  pet_id: string;
  full_name: string;
  email: string;
  occupation?: string;
  home_type: string;
  status: string;
  application_number: string;
  created_at?: string;
  pets?: Pet;
}

export async function createApplication(data: {
  user_id: string;
  pet_id: string;
  full_name: string;
  email: string;
  occupation?: string;
  home_type: string;
}): Promise<AdoptionApplication> {
  return request<AdoptionApplication>('/applications', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function getApplication(userId: string): Promise<AdoptionApplication | null> {
  return request<AdoptionApplication | null>(`/applications/${userId}`);
}

export interface ProgressStep {
  id: string;
  application_id: string;
  step: string;
  status: string;
  notes?: string;
  completed_at?: string;
  created_at: string;
}

export async function getApplicationProgress(applicationId: string): Promise<ProgressStep[]> {
  return request<ProgressStep[]>(`/applications/${applicationId}/progress`);
}

// ============================================
// 消息相关 API
// ============================================

export interface Conversation {
  id: string;
  name: string;
  msg: string;
  time: string;
  unread: boolean;
  system?: boolean;
}

export async function getConversations(userId: string): Promise<Conversation[]> {
  return request<Conversation[]>(`/messages/${userId}`);
}

export interface ChatData {
  name: string;
  avatar: string;
  messages: Array<{
    type: 'sent' | 'received';
    text: string;
    time: string;
  }>;
}

export async function getChatMessages(userId: string, contactId: string): Promise<ChatData> {
  return request<ChatData>(`/messages/chat/${userId}/${contactId}`);
}

export async function sendMessage(data: {
  user_id: string;
  content: string;
  type?: string;
  application_id?: string;
}): Promise<any> {
  return request('/messages', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}