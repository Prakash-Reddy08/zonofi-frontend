import React, { useRef, ReactNode, useState } from 'react';
import './screen-wrapper.scss';
import { Header, HeaderProps } from '../header/header';
import { Toast } from '@zonofi/seller-hub';

export interface ScreenWrapperProps {
  containerClassName?: string;
  children: React.ReactNode;
  childrenClassName?: string;
  headerProps?: HeaderProps;
  selectCheckbox?: ReactNode;
  chipFilters?: ReactNode;
  onScroll?: React.UIEventHandler<HTMLDivElement>;
  tabs?: ReactNode;
  onRefresh?: () => Promise<void> | void;
}

export const ScreenWrapper: React.FC<ScreenWrapperProps> = ({
  containerClassName = '',
  childrenClassName = '',
  children,
  headerProps,
  chipFilters,
  selectCheckbox,
  onScroll,
  tabs,
  onRefresh,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [pullDistance, setPullDistance] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const startY = useRef<number | null>(null);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (scrollRef.current?.scrollTop === 0) {
      startY.current = e.touches[0].clientY;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (startY.current !== null && scrollRef.current?.scrollTop === 0) {
      const distance = e.touches[0].clientY - startY.current;
      if (distance > 0) {
        e.preventDefault();
        setPullDistance(distance > 120 ? 120 : distance);
      }
    }
  };

  const handleTouchEnd = async () => {
    if (pullDistance > 60 && !isRefreshing) {
      setIsRefreshing(true);
      if (onRefresh) await onRefresh();
      else window.location.reload();
    }
    setPullDistance(0);
    setIsRefreshing(false);
    startY.current = null;
  };

  return (
    <div className={`screen-container ${containerClassName}`}>
      {/* HEADER/TABS/FILTERS: static, never moves */}
      <div className="screen-header">
        {headerProps && <Header {...headerProps} />}
        {selectCheckbox}
        {chipFilters}
        {tabs}
      </div>

      {/* Loader: fixed in viewport, moves slightly with pullDistance */}
      <div
        className={`refresh-loader-wrapper ${
          pullDistance > 0 || isRefreshing ? 'visible' : ''
        }`}
        style={{ top: 60 + pullDistance }} // moves slightly down with pull
      >
        <div className="refresh-loader" />
      </div>

      {/* Scrollable children: moves down only */}
      <div
        className={`screen-children ${childrenClassName}`}
        ref={scrollRef}
        onScroll={onScroll}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        style={{ transform: `translateY(${pullDistance}px)` }}
      >
        {children}
      </div>

      <Toast />
    </div>
  );
};
