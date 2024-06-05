import {
  colors,
  CustomSvg,
  fontConfig,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { CustomerRecordsEntity } from '@zonofi/seller-rtk-store';
import _ from 'lodash';
/* eslint-disable-next-line */
export interface LedgerDropDownProps {
  setOpenModal: (state: boolean) => void;
  selectedCustomer: CustomerRecordsEntity;
}

export const LedgerDropDown: React.FC<LedgerDropDownProps> = ({
  selectedCustomer,
  setOpenModal,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <TouchableOpacity
      onPress={() => setOpenModal(true)}
      style={{ width: '8%' }}
    >
      <View style={styles.container}>
        <Text style={[styles.text, { color: theme.text.primary }]}>
          {titleTruncate(selectedCustomer?.companyName ?? '', 15)}
        </Text>
        <CustomSvg svg={SVGS.DropDown} colors={{}} />
      </View>
      <Text style={styles.subText}>{selectedCustomer?.gstin ?? ''}</Text>
    </TouchableOpacity>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text: {
    ...fontConfig.default.regular,
    fontSize: 20,
    // color: colors.white.color,
    lineHeight: 24,
  },
  subText: {
    ...fontConfig.default.regular,
    fontSize: 13,
    color: colors.metallicSilver.primaryShade,
    lineHeight: 36,
  },
});

export default LedgerDropDown;
