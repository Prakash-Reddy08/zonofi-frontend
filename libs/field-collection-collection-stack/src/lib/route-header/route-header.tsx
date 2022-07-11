import { fontConfig } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/helpers';
import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Searchbar } from 'react-native-paper';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface RouteHeaderProps {
}

export const RouteHeader: React.FC<RouteHeaderProps> = ({
}) => {

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{Strings.SEL_ROUTES}</Text>
      <TouchableOpacity style={styles.buttonContainer}>
        <Icon
          name="search1"
          type="antdesign"
          color={colors.white.color}
          size={22}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.chineseBlack.color,
    height: hp(8),
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: wp(3),
    paddingBottom: hp(1),
  },
  text: {
    ...fontConfig.default.circularStdBold,
    fontSize: 24,
    color: colors.white.color,
    paddingLeft: wp(2),
  },
  buttonContainer: {
    paddingHorizontal: hp(2),
    paddingVertical: hp(1),
    flexDirection: 'row',
    backgroundColor: colors.charlestonGrey.color,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },
});
