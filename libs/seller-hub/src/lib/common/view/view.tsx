import {
  ReactNode,
  MouseEventHandler,
  forwardRef,
  UIEventHandler,
} from 'react';
import './view.scss';

interface ViewProps {
  children?: ReactNode;
  className?: string;
  onPress?: MouseEventHandler<HTMLDivElement>;
  onScroll?: UIEventHandler<HTMLDivElement>;
  style?: React.CSSProperties;
}

export const View = forwardRef<HTMLDivElement, ViewProps>(
  ({ children, className = '', onPress, onScroll, style }, ref) => {
    return (
      <div
        ref={ref}
        className={`view-card ${className}`}
        onClick={onPress}
        onScroll={onScroll}
        style={style}
      >
        {children}
      </div>
    );
  }
);
