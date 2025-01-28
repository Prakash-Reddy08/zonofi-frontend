import React from 'react';
import { View } from 'react-native';
import { Divider } from 'react-native-paper';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { BooleanFilterItems } from './boolean-filter-items';
import { Text } from '../common';
import { FilterCommonProps } from './interface';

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
