import { useState, useEffect } from 'react';
import { getFavorites, addFavorite, removeFavorite, getFavoritePets, Pet } from '../lib/api';

export function useFavorites(userId: string) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoritePets, setFavoritePets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchFavorites() {
      if (!userId) return;
      try {
        setLoading(true);
        const [ids, pets] = await Promise.all([
          getFavorites(userId),
          getFavoritePets(userId)
        ]);
        setFavorites(ids);
        setFavoritePets(pets);
        setError(null);
      } catch (err) {
        setError(err instanceof Error ? err.message : '获取收藏列表失败');
        console.error('获取收藏列表失败:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchFavorites();
  }, [userId]);

  const toggleFavorite = async (petId: string) => {
    try {
      if (favorites.includes(petId)) {
        await removeFavorite(userId, petId);
        setFavorites(prev => prev.filter(id => id !== petId));
        setFavoritePets(prev => prev.filter(p => p.id !== petId));
      } else {
        await addFavorite(userId, petId);
        setFavorites(prev => [...prev, petId]);
        // 重新获取完整列表以获取宠物详情
        const pets = await getFavoritePets(userId);
        setFavoritePets(pets);
      }
    } catch (err) {
      console.error('切换收藏状态失败:', err);
      throw err;
    }
  };

  return { favorites, favoritePets, loading, error, toggleFavorite };
}