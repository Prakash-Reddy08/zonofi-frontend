import React, { PropsWithChildren, useState } from 'react';
import {
  ScreenWrapper,
  ScreenWrapperProps,
} from '../screen-wrapper/screen-wrapper';
import { SideDrawer } from '../side-drawer/side-drawer';
import { HeaderProps } from '../header/header';
import { getWorkspace, useAppSelector } from '@zonofi/zono-money-store';

export interface FilterProps {
  chipFilters: React.ReactNode;
  selectCheckbox?: React.ReactNode;
}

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
  const props = {
    ...screenProps,
    headerProps: {
      onLeftPress: () => setDrawerOpen(true),
      usingBaseLayout: true,
      workspaceInfo: {
        id: workspace?.id,
        name: workspace?.spaceName,
        profilePic: workspace?.profilePic,
      },
      ...headerProps,
    },
    ...filterProps,
  };
  return (
    <>
      <ScreenWrapper {...props}>{children}</ScreenWrapper>
      <SideDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
};
