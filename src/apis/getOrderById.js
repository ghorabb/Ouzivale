import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

export const useGetOrderById = (orderId) => {
  return useQuery({
    queryKey: ['order', orderId],
    queryFn: async () => {
      if (!orderId) return null;
      const { data } = await axios.get(`${API_BASE_URL}/order/${orderId}`);
      return data.results.order;
    },
    enabled: !!orderId,
  });
};
