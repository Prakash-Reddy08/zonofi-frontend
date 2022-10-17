import { colors, fontConfig, SvgAsset } from '@zonofi/zono-money-design-system';
import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ItemUpiOptionsProps {
  iconUri: string;
  id: string;
  name: string;
  onPress: (id: string) => void;
  isSVG?: boolean;
}

export const ItemUpiOptions: React.FC<ItemUpiOptionsProps> = ({
  iconUri,
  id,
  name,
  onPress,
  isSVG = false,
}) => {
  return (
    <TouchableOpacity
      key={id}
      onPress={() => {
        onPress(id);
      }}
      style={styles.optionStyle}
    >
      <View style={styles.iconsView}>
        {isSVG ? (
          <SvgAsset SVGComponent={iconUri} height={40} width={40} />
        ) : (
          <Image source={{ uri: iconUri }} style={{ height: 40, width: 40 }} />
        )}
        <Text style={styles.upiOptionTextStyle}>{name}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  optionStyle: {
    flexDirection: 'column',
    alignContent: 'space-between',
    paddingBottom: wp('2%'),
    paddingHorizontal: wp('2%'),
    borderRadius: 10,
  },
  iconsView: { alignItems: 'center', width: wp('15%'), paddingTop: hp(1) },
  upiOptionTextStyle: {
    fontSize: 12,
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontWeight: fontConfig.default.circularStdRegular.fontWeight,
    color: colors.zonoWhite.color,
    paddingTop: hp('2%'),
  },
});
