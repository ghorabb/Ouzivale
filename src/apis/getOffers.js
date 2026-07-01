import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL;

const fetchOffers = async () => {
  const response = await axios.get(`${API_BASE_URL}/offer`);
  return response.data;
};

export const useGetOffers = () => {
  const { data, isPending, isError } = useQuery({
    queryKey: ['offers'],
    queryFn: fetchOffers,
  });

  const offers = data?.results?.offers || [];

  return { offers, isPending, isError };
};
