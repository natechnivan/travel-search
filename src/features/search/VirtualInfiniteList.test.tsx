import { render, screen } from '@testing-library/react';
import { VirtualInfiniteList } from './VirtualInfiniteList';
import { defaultFilters } from '../filters/filters-context';
import * as FiltersModule from '../filters/filters-context';
import * as HotelsModule from './useHotels';

jest.mock('../filters/filters-context', () => ({
  useFilters: jest.fn()
}));

jest.mock('./useHotels', () => ({
  useHotelsInfinite: jest.fn()
}));

// Mock HotelCard to simplify rendering and assertion
import type { Hotel } from './types';
jest.mock('../hotels/HotelCard', () => ({
  HotelCard: (props: Hotel) => <div data-testid="hotel-card">{props.name}</div>
}));

const useFilters = FiltersModule.useFilters as jest.MockedFunction<any>;
const useHotelsInfinite = HotelsModule.useHotelsInfinite as jest.MockedFunction<any>;

describe('VirtualInfiniteList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('shows loading initial state', () => {
    useFilters.mockReturnValue({ state: defaultFilters });
    useHotelsInfinite.mockReturnValue({ data: undefined, fetchNextPage: jest.fn(), hasNextPage: false, isFetchingNextPage: false, isLoading: true });
    render(<VirtualInfiniteList queryKey={["search"]} queryParams={{ search: '', sort: 'relevance' }} />);
    expect(screen.getByText('Loading…')).toBeInTheDocument();
  });

  it('renders hotel items from pages', async () => {
    useFilters.mockReturnValue({ state: defaultFilters });
    useHotelsInfinite.mockReturnValue({ data: { pages: [{ items: [{ id: 1, name: 'Hotel A', city: 'City', price: 1000, rating: 4, amenities: [] }] }] }, fetchNextPage: jest.fn(), hasNextPage: false, isFetchingNextPage: false, isLoading: false });

    render(<VirtualInfiniteList queryKey={["search"]} queryParams={{ search: '', sort: 'relevance' }} />);
    expect(screen.getByText('Hotel A')).toBeInTheDocument();
  });

  it('renders loader row when hasNextPage', () => {
    useFilters.mockReturnValue({ state: defaultFilters });
    useHotelsInfinite.mockReturnValue({ data: { pages: [{ items: [{ id: 1, name: 'Hotel A', city: 'City', price: 1000, rating: 4, amenities: [] }] }] }, fetchNextPage: jest.fn(), hasNextPage: true, isFetchingNextPage: false, isLoading: false });

    render(<VirtualInfiniteList queryKey={["search"]} queryParams={{ search: '', sort: 'relevance' }} />);
    expect(screen.getAllByText('Loading…').length).toBeGreaterThanOrEqual(1);
  });
});
