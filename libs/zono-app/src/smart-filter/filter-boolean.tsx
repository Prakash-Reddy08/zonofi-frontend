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
} from '@zonofi/seller-rtk-store';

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
