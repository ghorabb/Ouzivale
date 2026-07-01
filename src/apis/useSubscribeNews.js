import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const useSubscribeNews = () => {
  return useMutation({
    mutationFn: async (email) => {
      const response = await axios.post(`${API_BASE_URL}/news/subscribe`, {
        email,
      });
      return response.data;
    },
  });
};
