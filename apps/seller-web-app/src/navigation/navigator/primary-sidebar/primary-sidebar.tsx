import React, { Suspense, lazy, useContext } from 'react';
import {
  DtTourSidebarLeftRefs,
  DtTourSidebarRightRefs,
} from '../base-layout/base-layout-new';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { SideBarLeft } from '../sidebar-left/sidebar-left';
import { SidebarRight } from '../sidebar-right/sidebar-right';
import { Image, StyleSheet, View } from 'react-native';
import { SHARED_SVGS, ThemeContext, colors } from '@zonofi/shared';

interface PrimarySideBarProps {
  leftSidebarTourRefs: DtTourSidebarLeftRefs;
  rightSidebarTourRefs: DtTourSidebarRightRefs;
}

export const PrimarySideBar: React.FC<PrimarySideBarProps> = ({
  leftSidebarTourRefs,
  rightSidebarTourRefs,
}) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();

  // const LazySideBarLeft = lazy(() =>
  //   import('../sidebar-left/sidebar-left').then(({ SideBarLeft }) => ({
  //     default: SideBarLeft,
  //   }))
  // );

  // const LazySideBarRight = lazy(() =>
  //   import('../sidebar-right/sidebar-right').then(({ SidebarRight }) => ({
  //     default: SidebarRight,
  //   }))
  // );
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <View
        style={{
          marginVertical: 8,
          marginLeft: 10,
        }}
      >
        <View style={styles.brandLogoContainer}>
          <Image
            source={{
              uri: SHARED_SVGS.brandLogo,
            }}
            style={{
              minHeight: '100%',
              minWidth: '100%',
            }}
          />
        </View>
        <View style={{ flex: 1, flexDirection: 'row' }}>
          <SideBarLeft tourRefs={leftSidebarTourRefs} />
          {loggedInUserType !== 'support' && (
            <SidebarRight tourRefs={rightSidebarTourRefs} />
          )}
        </View>
      </View>
    </Suspense>
  );
};

const styles = StyleSheet.create({
  brandLogoContainer: {
    height: 50,
    backgroundColor: colors.white.color,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
});
