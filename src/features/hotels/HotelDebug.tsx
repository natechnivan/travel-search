import { useQuery } from '@tanstack/react-query';
import { fetchHotelsPaged } from '../../shared/api/hotel-api';
import { useFilters } from '../filters/filters-context';

export function HotelsDebug() {
  const { state } = useFilters();
  const { data, isLoading, error } = useQuery({
    queryKey: ['debug-hotels', state],
    queryFn: () => fetchHotelsPaged({ ...state, page: 1, pageSize: 20 }),
    staleTime: 60_000,
  });

  if (isLoading) return <p>Loading hotels…</p>;
  if (error) return <p style={{color:'crimson'}}>Error: {(error as Error).message}</p>;
  return <p>Loaded {data?.items.length ?? 0} hotels from MSW ✅</p>;
}