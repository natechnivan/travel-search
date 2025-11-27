import * as React from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { useFilters } from '../filters/filters-context';
import { useHotelsInfinite } from './useHotels';
import { HotelCard } from '../hotels/HotelCard';

export function VirtualInfiniteList({
  queryKey,
  queryParams
}: {
  queryKey: unknown[];
  queryParams: any;
}) {
  const { state: filters } = useFilters();

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading
  } = useHotelsInfinite(queryKey, { ...filters, ...queryParams, pageSize: 20 });

  // Flatten pages -> items
  const items = React.useMemo(
    () => (data?.pages ? data.pages.flatMap((p: any) => p.items) : []),
    [data]
  );

  // Container ref (scrollable element)
  const parentRef = React.useRef<HTMLDivElement>(null);

  // Virtualizer
  const rowVirtualizer = useVirtualizer({
    count: hasNextPage ? items.length + 1 : items.length, // add one "loader" row if more pages
    getScrollElement: () => parentRef.current,
    estimateSize: () => 92, // row height estimate (px)
    overscan: 5
  });

  // When user scrolls near the end, fetch next page
  React.useEffect(() => {
    const virtualItems = rowVirtualizer.getVirtualItems();
    const last = virtualItems[virtualItems.length - 1];
    if (!last) return;

    const isLoaderRow = last.index >= items.length; // the extra "loader" row
    if (isLoaderRow && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [rowVirtualizer.getVirtualItems(), items.length, hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (isLoading) return <div>Loading…</div>;

  const totalSize = rowVirtualizer.getTotalSize();
  const virtualItems = rowVirtualizer.getVirtualItems();

  return (
    <div
      ref={parentRef}
      style={{
        height: '70vh',
        overflow: 'auto',
        position: 'relative',
        border: '1px solid #e5e7eb',
        borderRadius: 8,
        background: '#fff'
      }}
    >
      <div
        style={{
          height: totalSize,
          width: '100%',
          position: 'relative'
        }}
      >
        {virtualItems.map(vi => {
          const isLoaderRow = vi.index >= items.length;

          return (
            <div
              key={vi.key}
              data-index={vi.index}
              ref={rowVirtualizer.measureElement}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                transform: `translateY(${vi.start}px)`,
                height: vi.size
              }}
            >
              {isLoaderRow ? (
                hasNextPage ? (
                  <div style={{ padding: 12 }}>Loading…</div>
                ) : (
                  <div style={{ padding: 12, opacity: 0.6 }}>No more results</div>
                )
              ) : (
                <HotelCard {...items[vi.index]} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}