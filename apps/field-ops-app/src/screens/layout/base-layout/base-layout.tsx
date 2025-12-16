import React, { PropsWithChildren, useMemo, useState } from 'react';
import {
  ScreenWrapper,
  ScreenWrapperProps,
} from '../screen-wrapper/screen-wrapper';
import { SideDrawer } from '../side-drawer/side-drawer';
import { HeaderProps } from '../header/header';
import { getWorkspace, useAppSelector } from '@zonofi/zono-money-store';
import { FilterProps } from '@zonofi/seller-hub';

type BaseLayoutProps = PropsWithChildren<{
  headerProps: HeaderProps;
  screenProps: Omit<ScreenWrapperProps, 'headerProps' | 'children'>;
  filterProps?: FilterProps;
}>;

export const BaseLayout: React.FC<BaseLayoutProps> = ({
  children,
  screenProps,
  headerProps,
  filterProps,
}) => {
  const workspace = useAppSelector(getWorkspace);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const combinedHeaderProps = useMemo<HeaderProps>(() => {
    const hasCustomLeftIcon = !!headerProps.leftIcon?.icon;

    return {
      ...headerProps,
      leftIcon: {
        ...headerProps.leftIcon,
        onPress: headerProps.leftIcon?.onPress ?? (() => setDrawerOpen(true)),
      },
      layout: {
        usingBaseLayout:
          headerProps.layout?.usingBaseLayout ?? !hasCustomLeftIcon,
        workspace: workspace,
      },
    };
  }, [headerProps, workspace]);

  return (
    <>
      <ScreenWrapper
        {...screenProps}
        headerProps={combinedHeaderProps}
        chipFilters={filterProps?.chipFilters}
        selectCheckbox={filterProps?.selectCheckbox}
      >
        {children}
      </ScreenWrapper>
      <SideDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
};
