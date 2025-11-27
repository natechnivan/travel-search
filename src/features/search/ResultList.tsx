import { VirtualInfiniteList } from './VirtualInfiniteList';
import { PagedList } from './PagedList';
import { useFilters } from '../filters/filters-context';

export function ResultsList({ mode, queryParams }:{
  mode: 'infinite'|'paged',
  queryParams: { search:string; sort:'price'|'rating'|'relevance' }
}){
  const { state: filters } = useFilters();
  const key = ['search', filters, queryParams];

  return mode === 'infinite'
    ? <VirtualInfiniteList queryKey={key} queryParams={queryParams} />
    : <PagedList queryKey={key} queryParams={queryParams} />;
}