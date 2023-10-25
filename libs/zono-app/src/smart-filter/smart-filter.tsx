import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback, useMemo } from 'react';
import { BlurBackground } from '../common/blur-background';
import { colors, globalStyles } from '../styles';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  ACTUAL_HEIGHT,
  InitialSortValues,
  SelectedFilterInput,
  SortField,
  SortFilter,
  Strings,
} from '../constants';
import { Divider } from 'react-native-paper';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  BooleanInputItemOptions,
  useAppSelector,
  dispatch,
  updateAppliedFilters,
  ArithmeticOperatorInputOptions,
  clearAppliedFilter,
  updateSortField,
  getFilters,
  ListInputItem,
  InputItem,
} from '@zonofi/seller-rtk-store';
import { useSmartFilter } from './use-smart-filter';
import { FilterSelectionSideView } from './filter-selection-side-view';
import { FilterView } from './filter-view';

interface RNSmartFilterProps {
  listInputItemOptions?: ListInputItemOptions[];
  stringInputItemOptions?: StringInputItemOptions[];
  booleanInputItemOptions?: BooleanInputItemOptions[];
  arithmeticInputItemOptions?: ArithmeticOperatorInputOptions[];
  sortFilters?: SortFilter[];
  initialSortField?: SortField;
}

export const RNSmartFilter = forwardRef(
  (
    props: RNSmartFilterProps,
    ref: React.MutableRefObject<BottomSheetModal>
  ) => {
    const {
      listInputItemOptions,
      booleanInputItemOptions,
      stringInputItemOptions,
      arithmeticInputItemOptions,
      sortFilters = [],
      initialSortField = InitialSortValues.defaultInitialSort,
    } = props;

    const hideSort = sortFilters?.length === 0;

    const initialState = {
      list:
        hideSort && listInputItemOptions[0]
          ? listInputItemOptions[0]
          : undefined,
      string: undefined,
      sort: !hideSort,
    };

    const { initalizeAllFilterOptions } = useSmartFilter();
    const [selectedListInput, setSelectedListInput] =
      React.useState<SelectedFilterInput>(initialState);
    const filterState = useAppSelector(getFilters);
    const sortField = filterState.sortField;

    const isFiltersActive = useMemo(() => {
      const isListFiltersActive = Object.values(
        filterState.listInputItem as ListInputItem
      )?.some?.((listItems: InputItem[]) =>
        listItems?.some?.((listItem: InputItem) => listItem?.selected)
      );

      const isStringFiltersActive = Object.values(
        filterState.stringInputItem
      )?.some((filteralue: string) => Boolean(filteralue));

      return isListFiltersActive || isStringFiltersActive;
    }, [filterState]);

    const updateSelectedListInput = (val: SelectedFilterInput) => {
      setSelectedListInput(val);
    };

    React.useEffect(() => {
      initalizeAllFilterOptions(
        listInputItemOptions,
        stringInputItemOptions,
        arithmeticInputItemOptions,
        booleanInputItemOptions,
        initialSortField
      );
    }, []);

    // variables
    const snapPoints = React.useMemo(() => ['50%', '90%'], []);

    const handleCloseModalPress = React.useCallback(() => {
      ref.current?.close();
    }, []);

    const backdropComponent = useCallback(() => <BlurBackground />, []);

    const isDisableAppliedFilters = React.useMemo(
      () => !isFiltersActive && !sortField.field,
      [isFiltersActive, sortField]
    );

    return (
      //@ts-ignore
      <BottomSheetModal
        ref={ref}
        index={1}
        snapPoints={snapPoints}
        backdropComponent={backdropComponent}
      >
        <View style={[globalStyles.flexColumn, globalStyles.flex1]}>
          <View
            style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mH16]}
          >
            <TouchableOpacity onPress={handleCloseModalPress}>
              <Icon
                type="feather"
                name="x"
                color={colors['lightTheme'].grey}
                size={30}
              />
            </TouchableOpacity>

            <Text
              style={[
                globalStyles.poppinSemiBold18,
                {
                  color: colors['lightTheme'].textPrimary,
                  marginLeft: hideSort ? 28 : 0,
                },
              ]}
            >
              {hideSort ? Strings.FILTER : Strings.FILTERS_SORT}
            </Text>
            <TouchableOpacity
              onPress={() => {
                dispatch(clearAppliedFilter(initialSortField));
              }}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold14,
                  { color: colors['lightTheme'].brandiesBlue },
                ]}
              >
                {Strings.CLEAR_ALL}
              </Text>
            </TouchableOpacity>
          </View>
          <Divider style={[globalStyles.divider]} />
          <View style={[globalStyles.flexRow, globalStyles.flex1]}>
            <FilterSelectionSideView
              selectedListInput={selectedListInput}
              updateSelectedListInput={updateSelectedListInput}
              listInputItemOptions={listInputItemOptions}
              stringInputItemOptions={stringInputItemOptions}
              hideSort={hideSort}
              sortField={sortField}
              filterState={filterState}
            />
            <Divider style={[{ height: ACTUAL_HEIGHT * 0.9, width: 1 }]} />
            <FilterView
              selectedInput={selectedListInput}
              sortFilters={sortFilters}
              sortField={sortField}
            />
          </View>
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
        </View>
      </BottomSheetModal>
    );
  }
);
