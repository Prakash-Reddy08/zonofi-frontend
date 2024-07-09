import { Text } from 'react-native';
import { RadioButtonItem } from '../common';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortDirection, SortFilter } from '../constants';
import { useCallback } from 'react';
import {
  dispatch,
  getSortField,
  updateSortField,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface FilterSortProps {
  sortFilters: SortFilter[];
}

export const FilterSort: React.FC<FilterSortProps> = ({ sortFilters }) => {
  const sortField = useAppSelector(getSortField);
  const isSelected = useCallback(
    (filter: SortFilter, sortdirection: SortDirection) =>
      sortField?.field === filter?.sortField &&
      sortField?.direction === sortdirection,
    [sortField.direction, sortField.field]
  );

  const onPressRadioButton = (direction: SortDirection, filter: SortFilter) => {
    if (isSelected(filter, direction)) {
      dispatch(
        updateSortField({
          field: '',
          direction: direction,
        })
      );
    } else {
      dispatch(
        updateSortField({
          field: filter.sortField,
          direction: direction,
        })
      );
    }
  };

  return (
    <View>
      {sortFilters?.map((filter, index) => (
        <View
          key={index}
          style={[globalStyles.mL4, index !== 0 && globalStyles.mT8]}
        >
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              globalStyles.mV16,
              index !== 0 && globalStyles.mT24,
              globalStyles.letterSpaceOneAndtwoTenth,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {filter?.name}
          </Text>
          <RadioButtonItem
            key={SortDirection.ASCENDING}
            isSelected={isSelected(filter, SortDirection.ASCENDING)}
            onPress={() => {
              onPressRadioButton(SortDirection.ASCENDING, filter);
            }}
            text={filter?.ascText}
            containerStyles={[globalStyles.mT0]}
          />
          <RadioButtonItem
            key={SortDirection.DESCENDING}
            isSelected={isSelected(filter, SortDirection.DESCENDING)}
            onPress={() => {
              onPressRadioButton(SortDirection.DESCENDING, filter);
            }}
            text={filter?.descText}
          />
        </View>
      ))}
    </View>
  );
};
