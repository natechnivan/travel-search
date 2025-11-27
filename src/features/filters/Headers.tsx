import { useFilters } from './filters-context';

function getActiveFiltersCount(s: ReturnType<typeof useFilters>['state']) {
  let c = 0;
  if (s.price[0] !== 0 || s.price[1] !== 10000) c++;
  if (s.rating !== null) c++;
  if (s.amenities.length > 0) c++;
  if (s.freeCancellation) c++;
  return c;
}

export function Header() {
  const { state } = useFilters();
  const count = getActiveFiltersCount(state);

  return (
    <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'12px 16px',background:'#fff',borderBottom:'1px solid #e5e7eb',position:'sticky',top:0}}>
      <strong>Travel Search</strong>
      <span>Filters {count ? `(${count})` : ''}</span>
    </header>
  );
}