import React, { Suspense } from 'react';
import {
  DtTourSidebarLeftRefs,
  DtTourSidebarRightRefs,
} from '../base-layout/base-layout-new';
import { SideBarLeft } from '../sidebar-left/sidebar-left';
import { SidebarRight } from '../sidebar-right/sidebar-right';
import { StyleSheet, View } from 'react-native';
import { Environment, SHARED_SVGS, colors } from '@zonofi/shared';
import './primary-sidebar.css';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';
import { getConfigValue } from '@zonofi/common';
 
interface PrimarySideBarProps {
  leftSidebarTourRefs: DtTourSidebarLeftRefs;
  rightSidebarTourRefs: DtTourSidebarRightRefs;
}

export const PrimarySideBar: React.FC<PrimarySideBarProps> = ({
  leftSidebarTourRefs,
  rightSidebarTourRefs,
}) => {
  const loggedInUserType = useGetLoggedInUserType();
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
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
      <View style={styles.root}>
        {isPharmConnect && (
          <View style={styles.brandLogoContainer}>
            <img src={SHARED_SVGS.brandLogo} />
          </View>
        )}
        <View style={styles.flexRow}>
          <SideBarLeft tourRefs={leftSidebarTourRefs} />
          {!['support', 'super-admin'].includes(loggedInUserType) && (
            <SidebarRight tourRefs={rightSidebarTourRefs} />
          )}
        </View>
      </View>
    </Suspense>
  );
};

const styles = StyleSheet.create({
  root: {
    marginVertical: 8,
    marginLeft: 10,
    boxShadow: 'rgba(0 0 0 / 0.09) -20px -20px 15px 15px',
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  brandLogoContainer: {
    minHeight: 56,
    paddingHorizontal: 10,
    justifyContent: 'center',
    backgroundColor: colors.white.color,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  flexRow: {
    flex: 1,
    flexDirection: 'row',
  },
});
