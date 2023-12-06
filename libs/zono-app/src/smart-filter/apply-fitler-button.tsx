import {
  InputItem,
  ListInputItem,
  dispatch,
  getFilters,
  updateAppliedFilters,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortField, Strings } from '../constants';
import _ from 'lodash';
import { isInitialSort } from '../helpers';

interface ApplyFilterButtonProps {
  handleCloseModalPress: () => void;
  initialSortField?: SortField;
  hideSort?: boolean;
}

export const ApplyFilterButton: React.FC<ApplyFilterButtonProps> = ({
  handleCloseModalPress,
  initialSortField,
  hideSort,
}) => {
  const filterState = useAppSelector(getFilters);
  const sortField = filterState.sortField;

  const selectedListItemCount = React.useMemo(() => {
    const val =
      Object.values(filterState.listInputItem as ListInputItem)?.reduce?.(
        (acc, listItems: InputItem[]) => {
          if (listItems) {
            acc +=
              listItems?.filter?.((listItem: InputItem) => listItem?.selected)
                .length || 0;
          }
          return acc;
        },
        0
      ) || 0;
    return val;
  }, [filterState.listInputItem]);

  const stringFilterCount = React.useMemo(
    () =>
      Object.values(filterState.stringInputItem).filter((filteralue: string) =>
        Boolean(filteralue)
      ).length,
    [filterState.stringInputItem]
  );

  const sortCount = React.useMemo(
    () => (hideSort || isInitialSort(initialSortField, sortField) ? 0 : 1),
    [sortField]
  );

  const isFiltersActive = React.useMemo(() => {
    return (
      selectedListItemCount + stringFilterCount > 0 ||
      !_.isEmpty(sortField?.field)
    );
  }, [selectedListItemCount, stringFilterCount, sortField]);

  const filterCount = React.useMemo(() => {
    return selectedListItemCount + stringFilterCount + sortCount;
  }, [selectedListItemCount, stringFilterCount, sortCount]);

  const buttonText = React.useMemo(() => {
    let temp = Strings.APPLY_FILTER;
    if (filterCount > 0) {
      temp = temp.replace(' ', ` ${filterCount} `);
    }
    if (filterCount > 1) {
      temp = `${temp}s`;
    }
    return temp;
  }, [filterCount]);

  return (
    <View
      style={[
        globalStyles.p12,
        { backgroundColor: colors['lightTheme'].secondary },
      ]}
    >
      <TouchableOpacity
        onPress={() => {
          dispatch(updateAppliedFilters());
          handleCloseModalPress();
        }}
        disabled={!isFiltersActive}
        style={[
          globalStyles.borderRd8,
          {
            backgroundColor: !isFiltersActive
              ? colors['lightTheme'].brightGray
              : colors['lightTheme'].crayolaBlue,
          },
        ]}
      >
        <Text
          style={[
            globalStyles.poppinBold16,
            globalStyles.pV12,
            globalStyles.alignSelfCenter,
            {
              color: !isFiltersActive
                ? colors['lightTheme'].black
                : colors['lightTheme'].textTertiary,
            },
          ]}
        >
          {buttonText}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
