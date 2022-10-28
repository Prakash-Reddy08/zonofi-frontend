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
export interface PaymentStackHeaderProps {
  onBackPress?: () => void;
  navigation?: any;
  title: string;
  buttonText?: string;
  onButtonPress?: () => void;
  isEnabled?: boolean;
}

export const PaymentStackHeader: React.FC<PaymentStackHeaderProps> = ({
  onBackPress,
  navigation,
  title,
  buttonText,
  onButtonPress,
  isEnabled = true,
}) => {
  const workspace = useAppSelector(getWorkspace);
  const onBackButtonPress = () => {
    if (_.isUndefined(onBackPress)) {
      if (navigation.canGoBack) {
        navigation.goBack();
      }
    } else {
      onBackPress();
    }
  };

  const onPress = () => {
    if (!_.isUndefined(onButtonPress)) {
      onButtonPress();
    }
  };
  return (
    <Header
      leftContainer={
        <View style={styles.container}>
          {isEnabled && (
            <TouchableOpacity style={styles.button} onPress={onBackButtonPress}>
              <Icon
                name="chevron-left"
                type="entypo"
                color={colors.white.color}
                size={25}
              />
            </TouchableOpacity>
          )}
          <Text style={styles.title}>{_.startCase(_.camelCase(title))}</Text>
        </View>
      }
      rightContainer={
        buttonText && (
          <TouchableOpacity style={styles.rightButton} onPress={onPress}>
            <Icon
              name="share-2"
              type="feather"
              color={colors.white.color}
              size={14}
            />
            <Text style={styles.buttonText}>{buttonText}</Text>
          </TouchableOpacity>
        )
      }
    />
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center' },
  button: { paddingRight: hvp(10) },
  title: {
    ...fontConfig.default.light,
    fontSize: 24,
    color: colors.white.color,
  },
  rightButton: {
    paddingHorizontal: wvp(30),
    paddingVertical: hvp(3),
    backgroundColor: 'rgba(41,46,54,1)',
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    height: hvp(40),
    alignSelf: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 14,
    paddingLeft: 7,
  },
});
