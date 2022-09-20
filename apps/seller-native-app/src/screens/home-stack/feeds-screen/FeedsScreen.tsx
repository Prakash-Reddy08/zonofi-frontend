import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { GradientView } from '@zonofi/seller-app-design-system';
import { Strings } from '@zonofi/helpers';
import { colors } from '@zonofi/seller-app-design-system';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Feed } from '@zonofi/seller-home-stack';
export const FeedsScreen: React.FC<HomeStackNavProps<'FeedsScreen'>> = ({
  navigation,
}) => {
  return (
    <GradientView style={styles.container}>
      <Text style={styles.text}>{Strings.ALL_NOTIFICATIONS}</Text>
      <Feed />
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingLeft: wp(8.5),
    paddingVertical: 0,
    justifyContent: 'space-between',
  },
  text: {
    color: colors.white.color,
    fontSize: 12,
  },
});
