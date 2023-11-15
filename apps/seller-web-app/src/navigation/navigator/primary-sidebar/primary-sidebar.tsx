import React, { Suspense, lazy } from 'react';
import {
  DtTourSidebarLeftRefs,
  DtTourSidebarRightRefs,
} from '../base-layout/base-layout-new';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { SideBarLeft } from '../sidebar-left/sidebar-left';
import { SidebarRight } from '../sidebar-right/sidebar-right';
import { Image, StyleSheet, View } from 'react-native';
import { SHARED_SVGS, colors } from '@zonofi/shared';

interface PrimarySideBarProps {
  leftSidebarTourRefs: DtTourSidebarLeftRefs;
  rightSidebarTourRefs: DtTourSidebarRightRefs;
}

export const PrimarySideBar: React.FC<PrimarySideBarProps> = ({
  leftSidebarTourRefs,
  rightSidebarTourRefs,
}) => {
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
              height: 50,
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
    minHeight: 60,
    justifyContent: 'center',
    backgroundColor: colors.white.color,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
  },
});
