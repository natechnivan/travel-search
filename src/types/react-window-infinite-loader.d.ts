declare module 'react-window-infinite-loader' {
  import { ComponentType } from 'react';
  import { FixedSizeListProps } from 'react-window';

  type InfiniteLoaderProps = {
    isItemLoaded: (index: number) => boolean;
    itemCount: number;
    loadMoreItems: (startIndex: number, stopIndex: number) => Promise<any> | void;
    threshold?: number;
    children: (helpers: {
      onItemsRendered: (props: { visibleStartIndex: number; visibleStopIndex: number }) => void;
      ref: React.Ref<any>;
    }) => JSX.Element;
  };

  const InfiniteLoader: ComponentType<InfiniteLoaderProps>;
  export default InfiniteLoader;
}
