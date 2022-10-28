import React from 'react';
import { Modal, View, Text, StyleSheet } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { Strings } from '@zonofi/zono-money-helpers';
import { Button, colors, fontConfig } from '@zonofi/seller-design-system';
import { logOut } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface LogoutDialogProps {
  openDialog: boolean;
  closeDialog: () => void;
}

export const LogoutDialog: React.FC<LogoutDialogProps> = ({
  openDialog,
  closeDialog,
}) => {
  const dispatch = useDispatch();
  return (
    <Modal transparent visible={openDialog}>
      <BlurView
        style={styles.blur}
        blurType="dark"
        blurAmount={10}
        reducedTransparencyFallbackColor="white"
      />
      <View style={styles.container}>
        <View style={styles.dialog}>
          <Text style={styles.boldText}>{Strings.LOGOUT_HEADING}</Text>
          <Text style={styles.regularText}>{Strings.ASK_LOGOUT}</Text>
          <View style={styles.buttonsContainer}>
            <Button
              text={Strings.NO_CANCEL}
              style={[
                styles.buttonStyle,
                {
                  backgroundColor: colors.darkElectricBlue.color,
                },
              ]}
              textStyle={styles.buttonText}
              onPress={() => closeDialog()}
              variant={'plain'}
            />
            <Button
              text={Strings.YES_LOGOUT}
              style={[
                styles.buttonStyle,
                { backgroundColor: colors.arsenic.primary },
              ]}
              textStyle={styles.buttonText}
              onPress={() => {
                dispatch(logOut());
              }}
              variant={'plain'}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  blur: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
  },
  container: { justifyContent: 'center', height: hp(100) },
  dialog: {
    backgroundColor: colors.charlestonGrey.color,
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: hp(3),
    height: hp(25),
    justifyContent: 'space-between',
    marginHorizontal: wp(3),
  },
  boldText: {
    ...fontConfig.default.bold,
    fontSize: 22,
    color: colors.white.color,
    lineHeight: 30,
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 18,
    color: colors.white.color,
    lineHeight: 24,
  },
  buttonsContainer: {
    flexDirection: 'row',
  },
  buttonStyle: {
    borderRadius: 6,
    paddingVertical: hp(1),
    paddingHorizontal: wp(8),
    marginHorizontal: wp(2),
  },
  buttonText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.white.color,
  },
});

export default LogoutDialog;
