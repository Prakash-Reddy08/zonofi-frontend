import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  Avatar,
  Header,
  widthPercentageToDPBoundsViewPort as wvp,
  heightPercentageToDPBoundsViewPort as hvp,
} from '@zonofi/shared';
import { useAppSelector } from '@zonofi/seller-utilities';
import { getWorkspace } from '@zonofi/seller-rtk-store';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { Strings } from '@zonofi/zono-money-helpers';

/* eslint-disable-next-line */
export interface CustomerStackHeaderProps {
  onBackPress?: () => void;
  navigation: any;
  title: string;
}

export const CustomerStackHeader: React.FC<CustomerStackHeaderProps> = ({
  onBackPress,
  navigation,
  title,
}) => {
  const onBackButtonPress = () => {
    if (_.isUndefined(onBackPress)) {
      if (navigation.canGoBack) {
        navigation.goBack();
      }
    } else {
      onBackPress();
    }
  };
  return (
    <Header
      leftContainer={
        <View style={styles.container}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={onBackButtonPress}
          >
            <Icon
              name="chevron-left"
              type="entypo"
              color={colors.white.color}
              size={25}
            />
          </TouchableOpacity>
          <Text style={styles.title}>{_.startCase(_.camelCase(title))}</Text>
        </View>
      }
      rightContainer={
        <TouchableOpacity style={styles.rightButton}>
          <Icon
            type={'evilicon'}
            name={'share-google'}
            size={25}
            color={colors.mayaBlue.color}
          />
        </TouchableOpacity>
      }
    />
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' },
  backButton: { paddingRight: wvp(10) },
  title: {
    ...fontConfig.default.light,
    fontSize: 24,
    color: colors.white.color,
  },
  rightButton: {
    paddingHorizontal: wvp(4),
    paddingVertical: hvp(2),
    backgroundColor: 'rgba(41,46,54,1)',
    borderRadius: 4,
  },
  edit: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 12,
  },
});
