import React from 'react';
import { View } from 'react-native';
import { globalStyles } from '../styles';
import { RadioButtonItem } from '../common';
import {
  BooleanInputItem,
  BooleanInputItemOptions,
  dispatch,
  getFilters,
  updateBooleanInputItem,
  useAppSelector,
  getMobileFilterByScreen,
  updateMobileFiltersByScreen,
  BooleanFilterKeys,
} from '@zonofi/seller-rtk-store';
import { FilterCommonProps } from './interface';
import { FiltersLoader } from './filter-loader';

interface FilterBooleanProps {
  booleanInputItemOptions: BooleanInputItemOptions[];
}

export const FilterBoolean: React.FC<FilterBooleanProps> = ({
  booleanInputItemOptions,
}) => {
  const filterInputs = useAppSelector(getFilters);

  const booleanInputItem = filterInputs.booleanInputItem as BooleanInputItem;

  const onPress = (booleanItem: BooleanInputItemOptions) => {
    dispatch(
      updateBooleanInputItem({
        key: booleanItem,
        value: !booleanInputItem[booleanItem],
      })
    );
  };

  return (
    <View style={[globalStyles.flexRowAlCenter, globalStyles.flexWrap]}>
      {booleanInputItemOptions?.map((booleanItem) => (
        <RadioButtonItem
          text={booleanItem}
          onPress={() => onPress(booleanItem)}
          isSelected={booleanInputItem?.[booleanItem]}
        />
      ))}
    </View>
  );
};

export const BooleanFilterItems: React.FC<FilterCommonProps> = ({ screen }) => {
  const { loading, filters } =
    useAppSelector(getMobileFilterByScreen(screen)) || {};
  const booleanFilterFields = filters?.booleanFilter || {};
  const onPress = (filterId: BooleanFilterKeys, state: boolean) => {
    const currentFilter = {
      ...booleanFilterFields,
      [filterId]: !state,
    };
    dispatch(
      updateMobileFiltersByScreen({
        screen: screen,
        filter: { ...filters, booleanFilter: currentFilter },
      })
    );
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
          count={Object.keys(booleanFilterFields).length}
          direction="row"
        />
      ) : (
        Object.entries(booleanFilterFields)?.map(([key, value]) => {
          return (
            <RadioButtonItem
              key={key}
              text={key}
              onPress={() => onPress(key as BooleanFilterKeys, value)}
              isSelected={value}
            />
          );
        })
      )}
    </View>
  );
};
