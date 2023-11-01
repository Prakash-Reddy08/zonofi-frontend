import { getFilters, useAppSelector } from '@zonofi/seller-rtk-store';
import { ListInputItemOptions, StringInputItemOptions } from '../types';
import { StyleSheet, View } from 'react-native';

interface FilterSideViewTextSelectedDotProps {
  stringInputItemOptions: StringInputItemOptions[];
  item: ListInputItemOptions | StringInputItemOptions;
}

export const FilterSideViewTextSelectedDot: React.FC<
  FilterSideViewTextSelectedDotProps
> = ({ stringInputItemOptions, item }) => {
  const filterState = useAppSelector(getFilters);
  const mapAndReduceBoolean = (array: any[]) => {
    return array
      ?.map((val) => val?.selected)
      ?.reduce((prev, curr) => prev || curr, false);
  };
  const isFilterSelected = (
    isFilterType: string,
    filterName: ListInputItemOptions | StringInputItemOptions
  ) => {
    if (isFilterType === 'list') {
      return mapAndReduceBoolean(filterState.listInputItem?.[filterName]);
    } else if (isFilterType === 'string') {
      return Boolean(filterState.stringInputItem?.[filterName]);
    }
  };

  return (
    isFilterSelected(
      stringInputItemOptions?.includes(item) ? 'string' : 'list',
      item
    ) && <View style={styles.dot} />
  );
};

const styles = StyleSheet.create({
  dot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: 'red',
    marginRight: 10,
  },
});
