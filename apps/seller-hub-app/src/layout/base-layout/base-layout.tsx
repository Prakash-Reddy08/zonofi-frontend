import React, { PropsWithChildren, useState } from 'react';
import {
  ScreenWrapper,
  ScreenWrapperProps,
} from '../screen-wrapper/screen-wrapper';
import { SideDrawer } from '../side-drawer/side-drawer';
import { HeaderProps } from '../header/header';
import { getWorkspace, useAppSelector } from '@zonofi/zono-money-store';

type BaseLayoutProps = PropsWithChildren<{
  headerProps: HeaderProps;
  screenProps: Omit<ScreenWrapperProps, 'headerProps' | 'children'>;
}>;

export const BaseLayout: React.FC<BaseLayoutProps> = ({
  children,
  screenProps,
  headerProps,
}) => {
  const workspace = useAppSelector(getWorkspace);
  const [drawerOpen, setDrawerOpen] = useState(false);
  let usingBaseLayout = true;
  const props = {
    ...screenProps,
    headerProps: {
      usingBaseLayout: true,
      workspaceInfo: {
        id: workspace?.id,
        name: workspace?.spaceName,
        profilePic: workspace?.profilePic,
      },
      ...headerProps,
      onLeftPress: () => {
        headerProps?.usingBaseLayout && !headerProps?.usingBaseLayout
          ? (() => {})()
          : setDrawerOpen(true);
        headerProps?.onLeftPress?.();
      },
    },
  };
  return (
    <>
      <ScreenWrapper {...props}>{children}</ScreenWrapper>
      <SideDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
};
