import { useState, useEffect } from 'react';
import { getPets, getPet, Pet } from '../lib/api';

export function usePets() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPets() {
      try {
        setLoading(true);
        const data = await getPets();
        setPets(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : '获取宠物列表失败');
        console.error('获取宠物列表失败:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchPets();
  }, []);

  return { pets, loading, error, refetch: () => getPets().then(setPets) };
}

export function usePet(id: string) {
  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPet() {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getPet(id);
        setPet(data);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : '获取宠物详情失败');
        console.error('获取宠物详情失败:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchPet();
  }, [id]);

  return { pet, loading, error };
}