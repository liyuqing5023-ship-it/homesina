import { useState, useEffect } from 'react';
import {
  createApplication,
  getApplication,
  getApplicationProgress,
  AdoptionApplication,
  ProgressStep
} from '../lib/api';

export function useApplication(userId: string) {
  const [application, setApplication] = useState<AdoptionApplication | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchApplication() {
      if (!userId) return;
      try {
        setLoading(true);
        const data = await getApplication(userId);
        setApplication(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : '获取申请信息失败');
        console.error('获取申请信息失败:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchApplication();
  }, [userId]);

  return { application, loading, error, setApplication };
}

export function useApplicationProgress(applicationId: string) {
  const [progress, setProgress] = useState<ProgressStep[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProgress() {
      if (!applicationId) return;
      try {
        setLoading(true);
        const data = await getApplicationProgress(applicationId);
        setProgress(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : '获取进度信息失败');
        console.error('获取进度信息失败:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchProgress();
  }, [applicationId]);

  return { progress, loading, error };
}

export function useCreateApplication() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const create = async (data: {
    user_id: string;
    pet_id: string;
    full_name: string;
    email: string;
    occupation?: string;
    home_type: string;
  }) => {
    try {
      setLoading(true);
      setError(null);
      const result = await createApplication(data);
      return result;
    } catch (err) {
      setError(err instanceof Error ? err.message : '创建申请失败');
      console.error('创建申请失败:', err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { create, loading, error };
}