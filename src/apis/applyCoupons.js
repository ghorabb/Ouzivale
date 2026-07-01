import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const applyCoupon = async (code) => {
  const response = await axios.post(`${API_BASE_URL}/coupon/apply`, { code });
  return response.data;
};

export const useApplyCoupon = () => {
  const mutation = useMutation({
    mutationFn: applyCoupon,
  });

  return {
    applyCoupon: mutation.mutate,
    isLoading: mutation.isPending,
    isError: mutation.isError,
    data: mutation.data,
  };
};
