import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { forwardRef, useCallback, useMemo, useState } from 'react';
import { BlurBackground } from '../common/blur-background';
import { colors, globalStyles } from '../styles';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import {
  ACTUAL_HEIGHT,
  SelectedFilterInput,
  SortField,
  SortFilter,
  Strings,
} from '../constants';
import { Divider } from 'react-native-paper';
import {
  getWorkspaceId,
  ListInputItemOptions,
  StringInputItemOptions,
  BooleanInputItemOptions,
  useAppSelector,
  dispatch,
  updateAppliedFilters,
  ArithmeticOperatorInputOptions,
  clearAppliedFilter,
  getSelectedPrincipalAccount,
  getSortField,
  updateSortField,
  SortDirection,
  getFilters,
  ListInputItem,
  InputItem,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { useSmartFilter } from './use-smart-filter';
import { FilterSelectionSideView } from './filter-selection-side-view';
import { FilterView } from './filter-view';

interface RNSmartFilterProps {
  listInputItemOptions?: ListInputItemOptions[];
  stringInputItemOptions?: StringInputItemOptions[];
  booleanInputItemOptions?: BooleanInputItemOptions[];
  arithmeticInputItemOptions?: ArithmeticOperatorInputOptions[];
  salesPage?: boolean;
  sortFilters?: SortFilter[];
  hideSort?: boolean;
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
      salesPage = false,
      sortFilters,
      hideSort = false,
      initialSortField,
    } = props;

    const initialState = {
      list:
        hideSort && listInputItemOptions[0]
          ? listInputItemOptions[0]
          : undefined,
      string: undefined,
      sort: !hideSort,
    };

    const { initalizeAllFilterOptions } = useSmartFilter();
    const [sortField, setSortField] = useState(useAppSelector(getSortField));
    const [selectedListInput, setSelectedListInput] =
      React.useState<SelectedFilterInput>(initialState);
    const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
    const workspaceId = useAppSelector(getWorkspaceId);
    const filterState = useAppSelector(getFilters);

    const isFiltersActive = useMemo(() => {
      const isListFiltersActive = Object.values(
        filterState.listInputItem as ListInputItem
      )?.some?.((listItems: InputItem[]) =>
        listItems?.some?.((listItem: InputItem) => listItem?.selected)
      );

      const isStringFiltersActive = Object.values(filterState.stringInputItem).some(
        (filteralue: string) => Boolean(filteralue)
      );

      return isListFiltersActive || isStringFiltersActive;
    }, [filterState]);

    const updateSelectedListInput = (val: SelectedFilterInput) => {
      setSelectedListInput(val);
    };

    const toggleSort = (sortField: SortField) => {
      setSortField(sortField);
    };

    React.useEffect(() => {
      initalizeAllFilterOptions(
        workspaceId,
        listInputItemOptions,
        stringInputItemOptions,
        arithmeticInputItemOptions,
        booleanInputItemOptions
      );
    }, [salesPage, selectedPrincipal, workspaceId]);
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
                const clearedSortField = initialSortField ?? {
                  field: '',
                  direction: SortDirection.ASCENDING,
                };
                dispatch(clearAppliedFilter());
                setSortField(clearedSortField);
                dispatch(updateSortField(clearedSortField));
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
              toggleSort={toggleSort}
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
