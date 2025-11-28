import React from 'react';
import { ResultsList } from '../features/search/ResultList';
import { SortBar } from '../features/search/SortBar';
import { FiltersPanel } from '../features/filters/FiltersPanel';

export function SearchPage(){
  const [mode, setMode] = React.useState<'infinite'|'paged'>('infinite');
  const [queryParams, setQueryParams] = React.useState({ search:'', sort:'relevance' as 'price'|'rating'|'relevance' });

  return (
    <main>
      <div style={{display:'flex',gap:8,alignItems:'center'}}>
        <SortBar onChange={setQueryParams}/>
        <label>Mode:&nbsp;
          <select value={mode} onChange={e=>setMode(e.target.value as 'infinite'|'paged')}>
            <option value="infinite">Infinite</option>
            <option value="paged">Paged</option>
          </select>
        </label>
      </div>
      <FiltersPanel />
      <ResultsList mode={mode} queryParams={queryParams} />
    </main>
  );
}