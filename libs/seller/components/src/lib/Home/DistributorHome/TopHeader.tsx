import React, { useContext, useState } from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { ThemeContext, colors } from '@zonofi/shared';
import {
  dispatch,
  getUserData,
  updateHomePageLastRefreshedDateTime,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { FeedDrawer } from './FeedDrawer';
import moment from 'moment';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { SVGS } from '../../Assets';
import { LogoutMenu } from './LogoutMenu';
import _ from 'lodash';

interface Props {
  scrollPosition: Animated.Value;
}

export const TopHeader: React.FC<Props> = ({ scrollPosition }) => {
  const { theme } = useContext(ThemeContext);
  const userData = useAppSelector(getUserData);
  const [isOpen, setIsOpen] = useState(false);
  const onOpenFeed = () => {
    dispatch(updateHomePageLastRefreshedDateTime(moment().valueOf()));
    setIsOpen(true);
  };
  const minHeaderHeight = 56;
  const maxHeaderHeight = 70;

  const [scrollValue, setScrollValue] = useState(0);

  const scrollInterpolation = scrollPosition.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const animatedStyles = {
    headerHeight: scrollInterpolation.interpolate({
      inputRange: [0, 1],
      outputRange: [maxHeaderHeight, minHeaderHeight],
    }),
    backgroundColor: scrollInterpolation.interpolate({
      inputRange: [0, 1],
      outputRange: ['transparent', 'white'],
    }),
    headingFontSize: scrollInterpolation.interpolate({
      inputRange: [0, 1],
      outputRange: [24, 16],
    }),
    paddingHorizontal: scrollInterpolation.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 16],
    }),
    paddingVertical: scrollInterpolation.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 8],
    }),
  };

  scrollPosition.addListener(({ value }) => {
    if (value === 0) {
      setScrollValue(0);
    } else {
      setScrollValue(1);
    }
  });

  return (
    <Animated.View
      style={{
        height: animatedStyles.headerHeight,
        paddingTop: 8,
        paddingBottom: 2,
      }}
    >
      <Animated.View
        style={[
          styles.flexRow,
          styles.justifyBetween,
          styles.width100Percent,
          {
            alignItems: 'center',
            backgroundColor: animatedStyles.backgroundColor,
            borderRadius: 8,
            paddingHorizontal: animatedStyles.paddingHorizontal,
            paddingVertical: animatedStyles.paddingVertical,
          },
        ]}
      >
        <View>
          <Animated.Text
            style={{
              ...(scrollValue === 0
                ? theme.fontConfig.semiBold
                : theme.fontConfig.bold),
              fontSize: animatedStyles.headingFontSize,
            }}
          >
            {`${scrollValue === 0 ? `Hello, ` : ''}${_.startCase(
              _.camelCase(userData?.firstName)
            )}`}
          </Animated.Text>
          {scrollValue === 0 && (
            <Animated.Text
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: 16,
                color: '#808285',
              }}
            >
              Welcome to PharmConnect 2.0
            </Animated.Text>
          )}
        </View>
        <View style={[styles.flexRow, styles.gap10]}>
          <TouchableOpacity
            style={scrollValue === 0 && styles.bellIcon}
            disabled={true}
          >
            <Image
              source={{ uri: Z_SVGS.Help }}
              style={{
                height: 24,
                width: 24,
              }}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={scrollValue === 0 && styles.bellIcon}
            onPress={onOpenFeed}
          >
            <Image
              source={{ uri: SVGS.Notification }}
              style={{
                height: 24,
                width: 24,
              }}
              nativeID='dt-tour-feed'
            />
          </TouchableOpacity>
          <LogoutMenu showBorder={scrollValue === 0} />
        </View>
        <FeedDrawer open={isOpen} onCloseDrawer={() => setIsOpen(false)} />
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  flexRow: {
    flexDirection: 'row',
  },
  justifyBetween: {
    justifyContent: 'space-between',
  },
  gap10: {
    // @ts-ignore
    gap: 10,
  },
  width100Percent: {
    width: '100%',
  },
  bellIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.zonoWhite.color,
    borderColor: colors.lightGrey.secondColor,
    borderWidth: 1,
    borderRadius: 8,
  },
});
