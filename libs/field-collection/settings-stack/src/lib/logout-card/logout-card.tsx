import { fontConfig, SvgAsset, SVGS } from '@zonofi/zono-money-design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React, { useState } from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import LogoutDialog from '../logout-dialog/logout-dialog';

/* eslint-disable-next-line */
export interface LogoutCardProps {}

export const LogoutCard: React.FC<LogoutCardProps> = () => {
  const [openDialog, setOpenDialog] = useState(false);
  return (
    <>
      <TouchableOpacity
        style={styles.container}
        onPress={() => setOpenDialog(true)}
      >
        <SvgAsset SVGComponent={SVGS.LogOut} height={16} width={16} />
        <Text style={styles.regularText18}>{Strings.LOG_OUT}</Text>
      </TouchableOpacity>
      <LogoutDialog
        openDialog={openDialog}
        closeDialog={() => setOpenDialog(false)}
      />
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.charlestonGrey.color,
    borderRadius: 10,
    paddingHorizontal: wp(2),
    paddingVertical: hp(1),
    flexDirection: 'row',
    alignItems: 'center',
  },
  regularText18: {
    ...fontConfig.default.circularStdMedium,
    fontSize: 18,
    color: colors.white.color,
    lineHeight: 24,
    paddingHorizontal: wp(2),
  },
});

export default LogoutCard;
