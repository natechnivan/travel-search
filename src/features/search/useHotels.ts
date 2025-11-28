import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { fetchHotelsInfinite, fetchHotelsPaged } from '../../shared/api/hotel-api';
import type { QueryParams, HotelPage } from './types';

// Named export 1
export function useHotelsInfinite(key: unknown[], params: QueryParams | Record<string, unknown>){
  return useInfiniteQuery({
    queryKey: [...key, { ...params, mode:'infinite' }],
    queryFn: ({ pageParam = null }) => fetchHotelsInfinite({ ...params, cursor: pageParam }),
    getNextPageParam: (last: HotelPage) => last.nextCursor ?? undefined,
    initialPageParam: null,
    staleTime: 60_000,
  });
}

// Named export 2
export function useHotelsPaged(key: unknown[], params: QueryParams | Record<string, unknown>){
  return useQuery({
    queryKey: [...key, { ...params, mode:'paged' }],
    queryFn: () => fetchHotelsPaged(params),
    staleTime: 60_000,
  });
}
