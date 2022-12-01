import {
  colors,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  Strings,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import _ from 'lodash';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

/* eslint-disable-next-line */
export interface KycDetailsConfirmationFieldProps {
  heading: string;
  value: string;
  step: number;
  setCurrent: (step: number) => void;
}

export const KycDetailsConfirmationField: React.FC<
  KycDetailsConfirmationFieldProps
> = ({ heading, value, step, setCurrent }) => {
  return (
    <View style={styles.container}>
      <View>
        <Text style={styles.header}>{heading}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
      <Text style={styles.edit} onPress={() => setCurrent(step)}>
        {_.startCase(Strings.EDIT)}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderColor: colors.onyx.color,
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: wvp(15),
    paddingVertical: hvp(5),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: hvp(3),
  },
  header: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.manatee.color,
    lineHeight: 25,
  },
  value: {
    ...fontConfig.default.regular,
    fontSize: 20,
    color: colors.white.color,
    lineHeight: 24,
  },
  edit: {
    ...fontConfig.default.bold,
    fontSize: 12,
    color: colors.paleCyan.color,
  },
});

export default KycDetailsConfirmationField;
