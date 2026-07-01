import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const fetchProducts = async ({ queryKey }) => {
  const [, keyword] = queryKey;

  const response = await axios.get(`${API_BASE_URL}/product`, {
    params: {
      keyword: keyword || undefined,
    },
  });

  return response.data.results;
};

// Only keyword is used now
export const useGetProducts = (keyword = '') => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['products', keyword],
    queryFn: fetchProducts,
    keepPreviousData: true, // keeps previous products while fetching
  });

  return {
    products: data || [],
    isLoading,
    isError,
  };
};
