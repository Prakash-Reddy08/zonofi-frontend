import { fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/helpers';
import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface HeaderProps {
  navigation: any;
  address: string;
}

export const HeaderCollect: React.FC<HeaderProps> = ({
  navigation,
  address,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.primaryConatiner}>
        <Text style={styles.primaryHeaderStyle}>{Strings.COLLECT}</Text>

        <View style={styles.secondaryContainer}>
          <Text numberOfLines={1} style={styles.secondaryTextAddress}>
            {address}
          </Text>
          <Text style={styles.secondaryChnagesTextStyle}>
            {Strings.CHANGES}
          </Text>
        </View>
      </View>

      <View style={styles.iconContainerView}>
        <View style={styles.iconContainer}>
          <SVGS.Share height="17px" />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: wp('100%'),
    backgroundColor: colors.chineseBlack.color,
    padding: 5,
    flexDirection: 'row',
    paddingBottom: 12,
  },
  primaryConatiner: {
    width: wp('84%'),
  },
  primaryHeaderStyle: {
    color: colors.white.color,
    fontWeight: 'bold',
    fontSize: 24,
    marginLeft: wp('4.6%'),
    width: wp('20%'),
  },
  secondaryContainer: {
    flexDirection: 'row',
    width: wp('80%'),
    marginLeft: '4.6%',
    flexWrap: 'wrap',
  },
  secondaryTextAddress: {
    color: 'white',
    fontSize: 12,
    paddingLeft: wp('1.2%'),
  },
  secondaryChnagesTextStyle: {
    color: '#64E6BA',
    fontFamily: fontConfig.default.circularStdRegular.fontFamily,
    fontSize: 12,
    paddingLeft: wp('1.3%'),
  },
  iconContainerView: {
    width: wp('14%'),
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: wp('11%'),
    backgroundColor: colors.charlestonGrey.color,
    justifyContent: 'center',
    alignSelf: 'center',
    alignItems: 'center',
    height: hp('3.9%'),
    borderRadius: 3,
  },
});
