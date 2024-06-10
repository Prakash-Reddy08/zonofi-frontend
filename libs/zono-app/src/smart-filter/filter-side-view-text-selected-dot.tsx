import {
  getFilters,
  useAppSelector,
  ListInputItemOptions,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';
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
  const searchListInputOptions = filterState['searchListInputItem'];

  const isFilterSelected = (
    isFilterType: string,
    filterName: ListInputItemOptions | StringInputItemOptions
  ) => {
    if (isFilterType === 'list') {
      return (
        mapAndReduceBoolean(filterState?.listInputItem?.[filterName]) ||
        mapAndReduceBoolean(
          filterState?.searchListInputItem?.[filterName as ListInputItemOptions]
            ?.listInputItem
        )
      );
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
      (listInputOptions?.[item] ||
        searchListInputOptions?.[item as ListInputItemOptions])
    ) {
      return (
        listInputOptions?.[item] ||
        searchListInputOptions?.[item as ListInputItemOptions]?.listInputItem
      )?.filter((i) => i?.selected)?.length;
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
