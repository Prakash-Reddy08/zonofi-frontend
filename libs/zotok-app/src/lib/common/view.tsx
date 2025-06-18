import {
  ReactNode,
  CSSProperties,
  MouseEventHandler,
  forwardRef,
  UIEventHandler,
} from 'react';

interface ViewProps {
  flexDirection?: 'row' | 'column';
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  onPress?: MouseEventHandler<HTMLDivElement>;
  onScroll?: UIEventHandler<HTMLDivElement>;
}

export const View = forwardRef<HTMLDivElement, ViewProps>(
  (
    {
      flexDirection = 'column',
      children,
      className = '',
      style = {},
      onPress,
      onScroll,
    },
    ref
  ) => {
    return (
      <div
        ref={ref}
        style={{ display: 'flex', flexDirection, ...style }}
        className={className}
        onClick={onPress}
        onScroll={onScroll}
      >
        {children}
      </div>
    );
  }
);
