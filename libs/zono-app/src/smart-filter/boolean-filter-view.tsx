import { BooleanInputItemOptions } from '@zonofi/seller-rtk-store';
import React from 'react';
import { View } from 'react-native';
import { Divider } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { BooleanFilterItems, FilterBoolean } from './filter-boolean';
import { Text } from '../common';
import { FilterCommonProps } from './interface';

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

export const BooleanFilter: React.FC<FilterCommonProps> = ({ screen }) => {
  return (
    <View>
      <View style={[globalStyles.mV20]}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold10,
            globalStyles.letterSpaceOneAndtwoTenth,
            { color: colors['lightTheme'].textPrimary },
            globalStyles.mB8,
            globalStyles.mH16,
          ]}
        >
          {Strings.FILTER_BY_ACTIONS.toUpperCase()}
        </Text>
        <BooleanFilterItems screen={screen} />
      </View>
      <Divider style={[globalStyles.divider]} />
    </View>
  );
};
