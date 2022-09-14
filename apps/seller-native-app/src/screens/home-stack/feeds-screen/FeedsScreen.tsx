import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import { GradientView } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/helpers';
import { colors } from '@zonofi/design-system';

export const FeedsScreen: React.FC<HomeStackNavProps<'FeedsScreen'>> = ({
  navigation,
}) => {
  return (
    <GradientView style={styles.container}>
      <TouchableOpacity>
        <Text style={styles.text}>{Strings.ALL_NOTIFICATIONS}</Text>
      </TouchableOpacity>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 0,
    paddingVertical: 0,
    justifyContent: 'space-between',
  },
  text: {
    color: colors.zonoWhite.color,
  },
});
