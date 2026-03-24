import { useState, useCallback } from 'react';
import { login as apiLogin, register as apiRegister, User } from '../lib/api';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = useCallback(async (email: string, password: string) => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiLogin(email, password);
      setUser(result.user);
      localStorage.setItem('user', JSON.stringify(result.user));
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : '登录失败');
      console.error('登录失败:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async (email: string, password: string, full_name: string) => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiRegister(email, password, full_name);
      setUser(result.user);
      localStorage.setItem('user', JSON.stringify(result.user));
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : '注册失败');
      console.error('注册失败:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('user');
  }, []);

  // 初始化时检查本地存储的用户信息
  const initAuth = useCallback(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('user');
      }
    }
  }, []);

  return { user, loading, error, login, register, logout, initAuth };
}