import BottomSheet from '@gorhom/bottom-sheet';
import { BlurView } from '@react-native-community/blur';
import { fontConfig } from '@zonofi/zono-money-design-system';
import React, { useMemo, useRef, useState } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Button } from '../button/button';
import { colors } from '../colors/colors';
import NetInfo from '@react-native-community/netinfo';
import { navigationRef, Strings } from '@zonofi/zono-money-helpers';
import { CommonActions, useNavigation } from '@react-navigation/native';

/* eslint-disable-next-line */
export interface ConnectivityComponentProps {
  visible?: boolean;
}

export const ConnectivityComponent: React.FC<ConnectivityComponentProps> = ({
  visible,
}) => {
  const bottomSheetRef = useRef<BottomSheet>(null);
  const snapPoints = useMemo(() => ['35%'], []);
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

  return (
    <Modal transparent visible={isOffline}>
      <BlurView style={styles.absolute} />
      <BottomSheet
        ref={bottomSheetRef}
        snapPoints={snapPoints}
        backgroundStyle={{
          backgroundColor: colors.charlestonGrey.color,
        }}
        index={0}
      >
        <View style={styles.container}>
          <View style={styles.center}>
            <Text style={styles.boldText}>{Strings.CONNECTION_ERROR}</Text>
          </View>
          <View style={styles.center}>
            <Text style={styles.regularText}>{Strings.NO_INTERNET}.</Text>
          </View>
          <Button
            variant="gradient"
            text="Try Again"
            onPress={() => {
              NetInfo.fetch().then((state) => {
                const offline = !(
                  state.isConnected && state.isInternetReachable
                );
                setOfflineStatus(offline);
              });
            }}
          />
        </View>
      </BottomSheet>
    </Modal>
  );
};

const styles = StyleSheet.create({
  absolute: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  container: {
    paddingHorizontal: wp(6),
    paddingVertical: hp(2),
    justifyContent: 'space-between',
    height: hp(30),
  },
  center: { alignItems: 'center' },
  boldText: {
    ...fontConfig.default.circularStdBold,
    fontSize: 22,
    color: colors.white.color,
  },
  regularText: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 18,
    color: colors.white.color,
    textAlign: 'center',
  },
});
export default ConnectivityComponent;
