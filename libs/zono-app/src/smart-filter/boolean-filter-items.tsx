import React from 'react';
import { View } from 'react-native';
import { globalStyles } from '../styles';
import { RadioButtonItem } from '../common';
import {
  useAppSelector,
  getMobileFilterByScreen,
  BooleanFilterKeys,
} from '@zonofi/seller-rtk-store';
import { FilterCommonProps } from './interface';
import { FiltersLoader } from './filter-loader';
import { updateFilterItem } from './helper';

export const BooleanFilterItems: React.FC<FilterCommonProps> = ({ screen }) => {
  const { loading, filters = {} } =
    useAppSelector(getMobileFilterByScreen(screen)) || {};
  const { booleanFilter = {} } = filters || {};

  const onPress = (filterId: BooleanFilterKeys, state: boolean) => {
    updateFilterItem(screen, filters, filterId, state);
  };

  return (
    <View
      style={[
        globalStyles.flexRowAlCenter,
        globalStyles.flexWrap,
        !loading && globalStyles.mH16,
      ]}
    >
      {loading ? (
        <FiltersLoader
          count={Object.keys(booleanFilter).length}
          direction="row"
        />
      ) : (
        Object.entries(booleanFilter)?.map(([key, value]) => {
          return (
            <RadioButtonItem
              key={key}
              text={key}
              onPress={() => onPress(key as BooleanFilterKeys, !value)}
              isSelected={value}
            />
          );
        })
      )}
    </View>
  );
};
