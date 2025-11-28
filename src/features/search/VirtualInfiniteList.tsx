import * as React from 'react';
import { FixedSizeList, ListChildComponentProps } from 'react-window';
import InfiniteLoader from 'react-window-infinite-loader';
import { useFilters } from '../filters/filters-context';
import { useHotelsInfinite } from './useHotels';
import { HotelCard } from '../hotels/HotelCard';
import type { QueryParams, Hotel } from './types';

export function VirtualInfiniteList({
  queryKey,
  queryParams
}: {
  queryKey: unknown[];
  queryParams: QueryParams;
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
  const items: Hotel[] = React.useMemo(
    () => (data?.pages ? (data.pages as { items: Hotel[] }[]).flatMap((p) => p.items) : []),
    [data]
  );

  // Container ref (scrollable element) and measure height
  const parentRef = React.useRef<HTMLDivElement | null>(null);
  const [height, setHeight] = React.useState<number>(() => Math.round(window.innerHeight * 0.7));
  React.useLayoutEffect(() => {
    const el = parentRef.current;
    if (!el) return;
    const set = () => setHeight(el.clientHeight);
    set();
    window.addEventListener('resize', set);
    return () => window.removeEventListener('resize', set);
  }, []);

  const itemCount = hasNextPage ? items.length + 1 : items.length;
  const isItemLoaded = (index: number) => index < items.length;
  const loadMoreItems = React.useCallback(async (_startIndex: number, _stopIndex: number) => {
    if (hasNextPage && !isFetchingNextPage) {
      await fetchNextPage();
    }
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  if (isLoading) return <div>Loading…</div>;

  const itemSize = 92;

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
      <InfiniteLoader
        isItemLoaded={isItemLoaded}
        itemCount={itemCount}
        loadMoreItems={loadMoreItems}
      >
          {({ onItemsRendered, ref }: { onItemsRendered: (props: { visibleStartIndex: number; visibleStopIndex: number }) => void; ref: React.Ref<any> }) => (
          <FixedSizeList
            height={height}
            width="100%"
            itemCount={itemCount}
            itemSize={itemSize}
            onItemsRendered={onItemsRendered}
            itemKey={(index: number) => items[index]?.id ?? `loader-${index}`}
            ref={ref as React.Ref<any>}
          >
            {({ index, style }: ListChildComponentProps) => {
              const isLoaderRow = index >= items.length;
              return (
                <div style={style}>
                  {isLoaderRow ? (
                    hasNextPage ? (
                      <div style={{ padding: 12 }}>Loading…</div>
                    ) : (
                      <div style={{ padding: 12, opacity: 0.6 }}>No more results</div>
                    )
                  ) : (
                    <HotelCard {...items[index]} />
                  )}
                </div>
              );
            }}
          </FixedSizeList>
        )}
      </InfiniteLoader>
    </div>
  );
}