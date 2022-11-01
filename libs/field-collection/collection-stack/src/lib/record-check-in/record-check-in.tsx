import { fontConfig, SVGS } from '@zonofi/zono-money-design-system';
import { colors } from '@zonofi/field-collection-design-system';
import React, { useState } from 'react';
import { StyleSheet, TouchableOpacity, Text, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import RecordCheckInDialog from '../record-check-in-dialog/record-check-in-dialog';
import { Strings } from '@zonofi/zono-money-helpers';

/* eslint-disable-next-line */
export interface RecordCheckInProps {
  navigation: any;
}

export const RecordCheckIn: React.FC<RecordCheckInProps> = ({ navigation }) => {
  const [openDialog, setOpenDialog] = useState(false);

  return (
    <>
      <TouchableOpacity
        style={styles.container}
        onPress={() => setOpenDialog(true)}
      >
        <View style={styles.svg}>
          <SVGS.RecordCheckIn />
        </View>
        <Text style={styles.text} numberOfLines={2}>
          {Strings.RECORD_CHECKIN}
        </Text>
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
  container: {
    backgroundColor: colors.charlestonGrey.color,
    width: wp(30),
    paddingHorizontal: wp(2),
    marginVertical: hp(2),
    paddingVertical: 10,
    justifyContent: 'center',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: wp(2),
    marginLeft: wp(3),
  },
  svg: { marginRight: wp(2) },
  text: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 14,
    color: colors.white.color,
    flexShrink: 1,
  },
});

export default RecordCheckIn;
