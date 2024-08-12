import { BooleanInputItemOptions } from '@zonofi/seller-rtk-store';
import React from 'react';
import { View } from 'react-native';
import { Divider } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { FilterBoolean } from './filter-boolean';
import { Text } from '../common';

interface BooleanFilterViewProps {
  booleanInputItemOptions: BooleanInputItemOptions[];
}
export const BooleanFilterView: React.FC<BooleanFilterViewProps> = ({
  booleanInputItemOptions,
}) => {
  return (
    <View>
      <View style={[globalStyles.mH16, globalStyles.mV20]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            { color: colors['lightTheme'].textPrimary },
            globalStyles.mB8,
          ]}
        >
          {Strings.FILTER_BY_ACTIONS.toUpperCase()}
        </Text>
        <FilterBoolean booleanInputItemOptions={booleanInputItemOptions} />
      </View>
      <Divider style={[globalStyles.divider]} />
    </View>
  );
};
