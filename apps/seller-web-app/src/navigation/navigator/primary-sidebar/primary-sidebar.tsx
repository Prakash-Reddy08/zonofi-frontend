import React, { Suspense, lazy, useRef, useState } from 'react';
import {
  DtTourSidebarLeftRefs,
  DtTourSidebarRightRefs,
} from '../base-layout/base-layout-new';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { SideBarLeft } from '../sidebar-left/sidebar-left';
import { SidebarRight } from '../sidebar-right/sidebar-right';
import './index.css';
import { Animated, Easing, Image, StyleSheet, View } from 'react-native';
import { SHARED_SVGS, colors } from '@zonofi/shared';
import { useLocation } from 'react-router-dom';

interface PrimarySideBarProps {
  leftSidebarTourRefs: DtTourSidebarLeftRefs;
  rightSidebarTourRefs: DtTourSidebarRightRefs;
}

export const PrimarySideBar: React.FC<PrimarySideBarProps> = ({
  leftSidebarTourRefs,
  rightSidebarTourRefs,
}) => {
  const loggedInUserType = useGetLoggedInUserType();
  const location = useLocation();
  const [fadeOut1] = useState(new Animated.Value(0));
  const [fadeOut2] = useState(new Animated.Value(0));

  const startAnimation1 = () => {
    console.log('pathName', location?.state?.prevRoute)
    if (location?.state?.prevRoute?.includes('home') ) {
      Animated.timing(fadeOut2, {
        toValue: 1,
        duration: 300,
        easing: Easing.linear,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(fadeOut2, {
        toValue: 1,
        duration: 0,
        easing: Easing.linear,
        useNativeDriver: true,
      }).start();
    }
  };

  const startAnimation2 = () => {
    Animated.timing(fadeOut1, {
      toValue: 1,
      duration: 300,
      easing: Easing.linear,
      useNativeDriver: true,
    }).start();
  };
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
  const renderContent = () => {
    if (location?.pathname?.includes('home')) {
      startAnimation2();
      return (
        <Animated.View style={[styles.brandLogo, { opacity: fadeOut1 }]}>
          <img src={SHARED_SVGS.brandFavLogo} style={{ marginTop: 6 }} />
        </Animated.View>
      );
    } else {
      startAnimation1();
      return (
        <Animated.View
          style={[styles.brandLogoContainer, { opacity: fadeOut2 }]}
        >
          <img src={SHARED_SVGS.brandLogo} />
        </Animated.View>
      );
    }
  };
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <View style={styles.root}>
        {renderContent()}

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
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  brandLogoContainer: {
    minHeight: 56,
    boxShadow: 'rgba(0 0 0 / 0.09) -20px -20px 15px 15px',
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
  brandLogo: {
    width: 47,
    minHeight: 56,
    boxShadow: 'rgba(0 0 0 / 0.09) -20px -20px 15px 15px',
    backgroundColor: colors.white.color,
    paddingHorizontal: 4,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
});
