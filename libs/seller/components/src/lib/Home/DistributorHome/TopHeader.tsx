import React, { useContext, useState } from 'react';
import {
  Animated,
  Image,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import {
  Environment,
  Strings,
  ThemeContext,
  colors,
  getConfigValue,
} from '@zonofi/shared';
import {
  dispatch,
  getUserData,
  updateHomePageLastRefreshedDateTime,
  useAppSelector,
  getWorkspace,
} from '@zonofi/seller-rtk-store';
import { FeedDrawer } from '../../Feeds/FeedDrawer';
import moment from 'moment';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { SVGS } from '../../Assets';
import { LogoutMenu } from './LogoutMenu';
import _ from 'lodash';
import { HelpMenu } from '../../HelpMenu';
import { FeedsButton } from '../../Feeds';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

interface Props {
  scrollPosition: Animated.Value;
  toggleKeyboardShortcutsModal?: () => void;
}

export const TopHeader: React.FC<Props> = ({
  scrollPosition,
  toggleKeyboardShortcutsModal,
}) => {
  const { theme } = useContext(ThemeContext);
  const userData = useAppSelector(getUserData);
  const workspaceDetails = useAppSelector(getWorkspace);
  const loggedInUserType = useGetLoggedInUserType();
  const companyName = ['principal', 'cfa'].includes(loggedInUserType)
    ? workspaceDetails?.businessDetails?.companyName
    : workspaceDetails?.spaceName;
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const welcomeText = isPharmConnect
    ? Strings.WELCOME_MESSAGE_3
    : Strings.WELCOME_MESSAGE_ZONO_DIGITAL;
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
        marginTop: 8,
        marginBottom: 2,
      }}
    >
      <Animated.View
        style={[
          styles.flexRow,
          styles.justifyBetween,
          styles.width100Percent,
          scrollValue !== 0 && styles.shadow,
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
              letterSpacing: 0.48,
            }}
          >
            {`${scrollValue === 0 ? `Hello, ` : ''}${
              companyName?.includes('.')
                ? companyName
                : _.startCase(_.camelCase(companyName))
            }`}
          </Animated.Text>
          {scrollValue === 0 && (
            <Animated.Text
              style={[
                {
                  fontSize: 16,
                  color: '#808285',
                },
                isPharmConnect
                  ? theme.fontConfig.semiBold
                  : theme.fontConfig.regular,
              ]}
            >
              {welcomeText.slice(0, -1)}
            </Animated.Text>
          )}
        </View>
        <View style={[styles.flexRow, styles.gap10, { alignItems: 'center' }]}>
          <HelpMenu showBorder={scrollValue === 0} />
          <FeedsButton showBorder={scrollValue === 0} nativeId="dt-tour-feed" />
          <LogoutMenu
            isHome
            showBorder={scrollValue === 0}
            toggleKeyboardShortcutsModal={toggleKeyboardShortcutsModal}
          />
        </View>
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
  shadow: {
    elevation: 3,
    shadowColor: '#00000029',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.6,
    shadowRadius: 6,
  },
});
