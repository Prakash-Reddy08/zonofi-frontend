import React, { useRef, UIEventHandler } from 'react';
import './screen-wrapper.scss';
import { Header, HeaderProps } from '../header/header';
import { Toast, View } from '@zonofi/seller-hub';
import PullToRefresh from 'react-simple-pull-to-refresh';

export interface ScreenWrapperProps {
  containerClassName?: string;
  children: React.ReactNode;
  childrenClassName?: string;
  headerProps?: HeaderProps;
  selectCheckbox?: ReactNode;
  chipFilters?: ReactNode;
  onScroll?: UIEventHandler<HTMLDivElement>;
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

  const handleRefresh = async () => {
    if (onRefresh) {
      await onRefresh();
    } else {
      window.location.reload();
    }
  };

  return (
    <View className={`screen-container ${containerClassName}`}>
      {headerProps && <Header {...headerProps} />}
      {selectCheckbox && selectCheckbox}
      {chipFilters && chipFilters}
      {tabs && tabs}

      <PullToRefresh
        onRefresh={handleRefresh}
        refreshingContent={<div className="refresh-loader"></div>}
        resistance={1.2}
        pullDownThreshold={60}
        pullDownContent={<div></div>}
      >
        <View
          ref={scrollRef}
          onScroll={onScroll}
          className={`screen-children ${childrenClassName}`}
        >
          {children}
        </View>
      </PullToRefresh>

      <Toast />
    </View>
  );
};
