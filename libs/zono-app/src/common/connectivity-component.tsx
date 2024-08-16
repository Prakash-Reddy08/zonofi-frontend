import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import NetInfo from '@react-native-community/netinfo';
import { CommonActions, useNavigation } from '@react-navigation/native';
import { getTopHeaderHeight, useAppSelector } from '@zonofi/seller-rtk-store';
import Icon from 'react-native-easy-icon';
import Animated, { SlideInUp, SlideOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Strings } from '../constants';
import { navigationRef } from '../helpers';
import { colors, globalStyles } from '../styles';
import { Text } from './text';

export interface ConnectivityComponentProps {}

export const ConnectivityComponent: React.FC<
  ConnectivityComponentProps
> = ({}) => {
  const [isOffline, setOfflineStatus] = useState(false);
  const navigation = useNavigation();

  const resetCurrentScreen = () => {
    const curr = navigationRef.getCurrentRoute();
    navigation.dispatch(
      CommonActions.reset({
        routes: [
          {
            name: curr?.name || '',
            params: curr?.params,
          },
        ],
      })
    );
  };

  React.useEffect(() => {
    const removeNetInfoSubscription = NetInfo.addEventListener((state) => {
      const offline = !(state.isConnected && state.isInternetReachable);
      setOfflineStatus(offline);
    });
    return () => removeNetInfoSubscription();
  }, []);

  React.useEffect(() => {
    if (!isOffline) {
      resetCurrentScreen();
    }
  }, [isOffline]);

  const topInsets = useSafeAreaInsets().top;
  const topHeaderHeight = useAppSelector(getTopHeaderHeight);

  return (
    isOffline && (
      <Animated.View
        entering={SlideInUp.duration(300)}
        exiting={SlideOutDown.duration(300)}
        style={[
          styles.absolute,
          globalStyles.flexRowAlCenter,
          globalStyles.p16,
          globalStyles.gap16,
          {
            backgroundColor: colors['lightTheme'].grey25Opacity,
            marginTop: topHeaderHeight + topInsets,
          },
        ]}
      >
        <Icon
          name={'wifi-off'}
          type={'feather'}
          size={22}
          color={colors['lightTheme'].grey87Opacity}
        />
        <View>
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              { color: colors['lightTheme'].grey },
            ]}
          >
            {Strings.LOW_INTERNET}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textPrimaryGrey },
            ]}
          >
            {Strings.CHECK_INTERNET_CONNECTION}
          </Text>
        </View>
      </Animated.View>
    )
  );
};

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
  },
});
export default ConnectivityComponent;
