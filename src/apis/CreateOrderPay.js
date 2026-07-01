import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const createOrderPay = async (orderData) => {
  const response = await axios.post(`${API_BASE_URL}/order/pay`, orderData);
  return response.data;
};

export const useCreateOrderPay = () => {
  const mutation = useMutation({
    mutationFn: createOrderPay,
  });

  return {
    createOrderPay: mutation.mutateAsync,
    isLoading: mutation.isPending,
    isError: mutation.isError,
    data: mutation.data,
    error: mutation.error,
  };
};
