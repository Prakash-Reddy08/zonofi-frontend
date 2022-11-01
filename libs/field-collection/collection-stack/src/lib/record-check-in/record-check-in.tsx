import { fontConfig } from '@zonofi/zono-money-design-system';
import { colors } from '@zonofi/field-collection-design-system';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import Icon from 'react-native-easy-icon';
import RecordCheckInDialog from '../record-check-in-dialog/record-check-in-dialog';

/* eslint-disable-next-line */
export interface RecordCheckInProps {
  navigation: any;
}

export const RecordCheckIn: React.FC<RecordCheckInProps> = ({ navigation }) => {
  const [openDialog, setOpenDialog] = useState(false);

  return (
    <>
      <TouchableOpacity
        style={{ marginRight: wp(3) }}
        onPress={() => setOpenDialog(true)}
      >
        <Icon
          name={'location'}
          type={'evilicon'}
          color={colors.white.color}
          size={30}
        />
      </TouchableOpacity>
      <RecordCheckInDialog
        openDialog={openDialog}
        closeDialog={() => setOpenDialog(false)}
        navigation={navigation}
      />
    </>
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

export default RecordCheckIn;
