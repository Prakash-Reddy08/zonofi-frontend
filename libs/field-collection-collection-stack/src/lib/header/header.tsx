import { BackButton, fontConfig, SvgAsset, SVGS } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/helpers';
import _ from 'lodash';
import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-easy-icon';
import { IconType } from 'react-native-easy-icon/src/Icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface HeaderProps {
  header?: string;
  subHeader?: string;
  navigation: any;
  iconName: string;
  iconType: IconType;
  isChange?: boolean;
  changeOnPress?: () => void;
  onPress?: () => void;
  isIcon?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  navigation,
  isChange = false,
  isIcon = true,
  iconName,
  iconType,
  onPress,
  header,
  subHeader,
  changeOnPress,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <BackButton marginRight={wp(2)} />
        <View>
          {!_.isUndefined(header) && (
            <Text style={styles.header}>
              {_.startCase(_.camelCase(header))}
            </Text>
          )}
          <View style={styles.flexRow}>
            {!_.isUndefined(subHeader) && (
              <Text style={styles.subHeader}>
                {_.startCase(_.camelCase(subHeader))}
              </Text>
            )}
            {isChange && (
              <TouchableOpacity
                onPress={changeOnPress}
                style={styles.changeContainer}
              >
                <Text style={styles.changes}>{Strings.CHANGES}</Text>
                <Icon
                  name={'arrow-circle-right'}
                  type={'font-awesome5'}
                  color={colors.mediumAquamarine.color}
                  size={12}
                />
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
      {isIcon && (
        <TouchableOpacity style={styles.iconContainer} onPress={onPress}>
          <Icon
            name={iconName}
            type={iconType}
            color={colors.white.color}
            size={20}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.chineseBlack.color,
    height: hp(10),
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: wp(3),
    paddingBottom: hp(1),
  },
  flexRow: { flexDirection: 'row' },
  left: { flexDirection: 'row', alignItems: 'center' },
  header: {
    ...fontConfig.default.circularStdBold,
    fontSize: 24,
    color: colors.white.color,
  },
  subHeader: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    color: colors.white.color,
  },
  changeContainer: { flexDirection: 'row', marginLeft: wp(1) },
  changes: {
    ...fontConfig.default.circularStdRegular,
    fontSize: 12,
    color: colors.mediumAquamarine.color,
  },
  iconContainer: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: colors.charlestonGrey.color,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 6,
  },
});
