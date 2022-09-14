import { HomeStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import { Text, TouchableOpacity, StyleSheet } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { GradientView } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/helpers';
import { colors } from '@zonofi/design-system';

export const PrincipalScreen: React.FC<
  HomeStackNavProps<'PrincipalScreen'>
> = ({ navigation }) => {
  return (
    <GradientView style={styles.container}>
      <TouchableOpacity>
        <Text style={styles.text}>{Strings.PRINCIPAL_LEDGER}</Text>
        <Text style={styles.text}>{Strings.LATEST_ORDERS}</Text>
        <Text style={styles.text}>{Strings.LATEST_CLAIMS}</Text>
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
