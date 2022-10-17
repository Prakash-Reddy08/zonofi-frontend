import { fontConfig } from '@zonofi/zono-money-design-system';
import { Button, colors } from '@zonofi/field-collection-design-system';
import {
  fieldCollectionLogOut,
  selectCustomerGroup,
} from '@zonofi/zono-money-store';
import React from 'react';
import { Modal, View, Text, StyleSheet } from 'react-native';
import { BlurView } from '@react-native-community/blur';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import { Strings } from '@zonofi/zono-money-helpers';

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
                { backgroundColor: colors.arsenic.color },
              ]}
              textStyle={styles.buttonText}
              onPress={() => {
                dispatch(
                  selectCustomerGroup({
                    customerGroupId: '',
                    customerGroupName: '',
                  })
                );
                dispatch(fieldCollectionLogOut());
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
  },
  boldText: {
    ...fontConfig.default.circularStdBold,
    fontSize: 22,
    color: colors.white.color,
    lineHeight: 30,
  },
  regularText: {
    ...fontConfig.default.circularStdRegular,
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
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
  },
});

export default LogoutDialog;
