import {
  InputItem,
  ListInputItem,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getFilters,
  getSortField,
  store,
  updateAppliedFilters,
  updateSortField,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortDirection, Strings } from '../constants';
import _ from 'lodash';

interface ApplyFilterButtonProps {
  handleCloseModalPress: () => void;
}

export const ApplyFilterButton: React.FC<ApplyFilterButtonProps> = ({
  handleCloseModalPress,
}) => {
  const sortField = useAppSelector(getSortField);
  const filterState = useAppSelector(getFilters);
  const appliedFilters = getAppliedFilters(store.getState());

  const isFiltersActive = React.useMemo(() => {
    const isListFiltersActive = Object.values(
      filterState.listInputItem as ListInputItem
    )?.some?.((listItems: InputItem[]) =>
      listItems?.some?.((listItem: InputItem) => listItem?.selected)
    );

    const isStringFiltersActive = Object.values(
      filterState.stringInputItem
    ).some((filteralue: string) => Boolean(filteralue));

    return isListFiltersActive || isStringFiltersActive;
  }, [filterState]);

  const isDisableAppliedFilters = React.useMemo(
    () => !isFiltersActive && !sortField.field,
    [isFiltersActive, sortField]
  );

  React.useEffect(() => {
    if (!_.isEmpty(appliedFilters)) {
      if (isDisableAppliedFilters) {
        dispatch(clearAppliedFilter());
      }
    }
  }, [filterState, sortField]);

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
          dispatch(updateSortField(sortField));
          handleCloseModalPress();
        }}
        disabled={isDisableAppliedFilters}
        style={[
          globalStyles.borderRd8,
          {
            backgroundColor: isDisableAppliedFilters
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
              color: isDisableAppliedFilters
                ? colors['lightTheme'].black
                : colors['lightTheme'].textTertiary,
            },
          ]}
        >
          {Strings.APPLY_FILTER}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
