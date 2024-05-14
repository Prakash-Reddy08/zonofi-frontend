import { getFilters, useAppSelector } from '@zonofi/seller-rtk-store';
import { ListInputItemOptions, StringInputItemOptions } from '../types';
import { StyleSheet, View } from 'react-native';
import { Text } from 'react-native';
import { colors, globalStyles } from '../styles';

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

  const stringOptions = filterState['stringInputItem'];

  const listInputOptions = filterState['listInputItem'];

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

  const filterSelected = isFilterSelected(
    stringInputItemOptions?.includes(item) ? 'string' : 'list',
    item
  );

  const filteredOptionsLength = () => {
    if (stringInputItemOptions?.includes(item) && stringOptions?.[item]) {
      return 1;
    } else if (
      !stringInputItemOptions?.includes(item) &&
      listInputOptions?.[item]
    ) {
      return listInputOptions?.[item]?.filter((i) => i?.selected)?.length;
    }
  };

  return (
    filterSelected && (
      <View style={[styles.dot, globalStyles.flexRowAlCenterJcCenter]}>
        <Text
          style={[
            { color: colors['lightTheme'].white },
            globalStyles.ttHovesDemiBold10,
          ]}
        >
          {filteredOptionsLength()}
        </Text>
      </View>
    )
  );
};

const styles = StyleSheet.create({
  dot: {
    height: 20,
    width: 20,
    borderRadius: 50,
    backgroundColor: 'red',
  },
});
