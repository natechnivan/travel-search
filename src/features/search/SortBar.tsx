import React from 'react';
import { useDebounce } from '../../shared/hooks/useDebounce';

type Props = { onChange: (p:{search:string; sort:'price'|'rating'|'relevance'}) => void };
export function SortBar({ onChange }: Props){
  const [search, setSearch] = React.useState('');
  const [sort, setSort] = React.useState<'price'|'rating'|'relevance'>('relevance');
  const debounced = useDebounce(search, 400);

  React.useEffect(() => { onChange({ search: debounced, sort }); }, [debounced, sort, onChange]);

  return (
    <div style={{display:'flex',gap:8,margin:'12px 0'}}>
      <input placeholder="Search hotels or city" value={search} onChange={e=>setSearch(e.target.value)} />
      <select value={sort} onChange={e=>setSort(e.target.value as any)}>
        <option value="relevance">Relevance</option>
        <option value="price">Price</option>
        <option value="rating">Rating</option>
      </select>
    </div>
  );
}
