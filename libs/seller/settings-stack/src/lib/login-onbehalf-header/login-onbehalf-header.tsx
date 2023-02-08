import React from 'react';

import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import {
  Header,
  heightPercentageToDPBoundsViewPort as hvp,
} from '@zonofi/shared';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface LoginOnBehalfHeaderProps {
  onBackPress?: () => void;
  title?: string;
}

export const LoginOnBehalfHeader: React.FC<LoginOnBehalfHeaderProps> = ({
  onBackPress,
  title,
}) => {
  return (
    <Header
      leftContainer={
        <View style={styles.container}>
          <TouchableOpacity style={styles.button} onPress={onBackPress}>
            <Icon
              name="chevron-left"
              type="entypo"
              color={colors.white.color}
              size={25}
            />
          </TouchableOpacity>
          {title && (
            <Text style={styles.title}>{_.startCase(_.camelCase(title))}</Text>
          )}
        </View>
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
});
