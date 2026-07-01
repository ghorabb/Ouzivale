import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const createOrder = async (orderData) => {
  const response = await axios.post(`${API_BASE_URL}/order`, orderData);
  return response.data;
};

export const useCreateOrder = () => {
  const mutation = useMutation({
    mutationFn: createOrder,
  });

  return {
    createOrder: mutation.mutateAsync,
    isLoading: mutation.isPending,
    isError: mutation.isError,
    data: mutation.data,
    error: mutation.error,
  };
};
