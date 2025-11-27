import { useFilters } from './filters-context';

export function FiltersPanel() {
  const { state, setPrice, setRating, toggleAmenity, setFreeCancellation, reset } = useFilters();
  const [min, max] = state.price;

  return (
    <div style={{ display:'flex', gap:12, flexWrap:'wrap', margin:'12px 0' }} role="region" aria-label="Filters">
      <label>Min
        <input type="number" value={min} onChange={e => setPrice([Number(e.target.value || 0), max])} />
      </label>
      <label>Max
        <input type="number" value={max} onChange={e => setPrice([min, Number(e.target.value || 0)])} />
      </label>

      <label>Rating
        <select value={state.rating ?? ''} onChange={e => setRating(e.target.value ? Number(e.target.value) : null)}>
          <option value="">Any</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
          <option value="5">5</option>
        </select>
      </label>

      <label>
        <input type="checkbox" checked={state.amenities.includes('wifi')} onChange={() => toggleAmenity('wifi')} />
        Wi-Fi
      </label>
      <label>
        <input type="checkbox" checked={state.amenities.includes('pool')} onChange={() => toggleAmenity('pool')} />
        Pool
      </label>

      <label>
        <input type="checkbox" checked={state.freeCancellation} onChange={e => setFreeCancellation(e.target.checked)} />
        Free cancellation
      </label>

      <button onClick={reset}>Reset</button>
    </div>
  );
}