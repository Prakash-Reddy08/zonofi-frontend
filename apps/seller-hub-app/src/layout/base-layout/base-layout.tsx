import React, { PropsWithChildren, useState } from 'react';
import {
  ScreenWrapper,
  ScreenWrapperProps,
} from '../screen-wrapper/screen-wrapper';
import { SideDrawer } from '../side-drawer/side-drawer';
import { HeaderProps } from '../header/header';

type BaseLayoutProps = PropsWithChildren<{
  headerProps: HeaderProps;
  screenProps?: Omit<ScreenWrapperProps, 'headerProps' | 'children'>;
}>;

export const BaseLayout: React.FC<BaseLayoutProps> = ({
  children,
  screenProps,
  headerProps,
}) => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const props = {
    ...screenProps,
    headerProps: {
      ...headerProps,
      onLeftPress: () => setDrawerOpen(true),
    },
  };
  return (
    <>
      <ScreenWrapper {...props}>{children}</ScreenWrapper>
      <SideDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
    </>
  );
};
