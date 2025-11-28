import React from 'react';
import { useHotelsPaged } from './useHotels';
import { useFilters } from '../filters/filters-context';
import { HotelCard } from '../hotels/HotelCard';
import type { QueryParams, Hotel } from './types';

export function PagedList({ queryKey, queryParams }:{ queryKey: unknown[], queryParams: QueryParams }) {
  const { state: filters } = useFilters();
  const [page, setPage] = React.useState(1);
  const { data, isFetching } = useHotelsPaged(queryKey, { ...filters, ...queryParams, page, pageSize: 20 });

  return (
    <>
      <ul style={{listStyle:'none', padding:0}}>
        {data?.items.map((h: Hotel) => <li key={h.id}><HotelCard {...h} /></li>)}
      </ul>
      <nav style={{display:'flex',gap:8,alignItems:'center',justifyContent:'center',padding:'12px'}}>
        <button disabled={page===1 || isFetching} onClick={()=>setPage(p=>p-1)}>Prev</button>
        <span>{page} / {data?.totalPages ?? '…'}</span>
        <button disabled={(data?.totalPages ?? 1) <= page || isFetching} onClick={()=>setPage(p=>p+1)}>Next</button>
      </nav>
    </>
  );
}