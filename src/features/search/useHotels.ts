import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { fetchHotelsInfinite, fetchHotelsPaged } from '../../shared/api/hotel-api';

// Named export 1
export function useHotelsInfinite(key: unknown[], params: any){
  return useInfiniteQuery({
    queryKey: [...key, { ...params, mode:'infinite' }],
    queryFn: ({ pageParam = null }) => fetchHotelsInfinite({ ...params, cursor: pageParam }),
    getNextPageParam: last => last.nextCursor ?? undefined,
    staleTime: 60_000,
    keepPreviousData: true,
  });
}

// Named export 2
export function useHotelsPaged(key: unknown[], params: any){
  return useQuery({
    queryKey: [...key, { ...params, mode:'paged' }],
    queryFn: () => fetchHotelsPaged(params),
    staleTime: 60_000,
    keepPreviousData: true,
  });
}
