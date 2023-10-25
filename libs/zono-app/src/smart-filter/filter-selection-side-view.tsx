import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import {
  FilterInputs,
  ListInputItemOptions,
  SortField,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { SelectedFilterInput, Strings } from '../constants';

interface FilterSelectionSideViewProps {
  listInputItemOptions?: ListInputItemOptions[];
  stringInputItemOptions?: StringInputItemOptions[];
  selectedListInput: SelectedFilterInput;
  updateSelectedListInput: (val: SelectedFilterInput) => void;
  hideSort?: boolean;
  sortField: SortField;
  filterState: FilterInputs;
}
export const FilterSelectionSideView: React.FC<
  FilterSelectionSideViewProps
> = ({
  listInputItemOptions,
  stringInputItemOptions = [],
  selectedListInput,
  updateSelectedListInput,
  hideSort,
  sortField,
  filterState,
}) => {
  const totalFilterOptions = [
    ...(stringInputItemOptions ?? []),
    ...(listInputItemOptions ?? []),
  ];

  React.useEffect(() => {
    const temp = [...viewedFilters];
    if (!temp.includes(selectedListInput.list))
      temp.push(selectedListInput.list);
    if (!temp.includes(selectedListInput.string))
      temp.push(selectedListInput.string);
    setViewedFilters(temp);
  }, [selectedListInput]);

  const [viewedFilters, setViewedFilters] = React.useState<
    (ListInputItemOptions | StringInputItemOptions)[]
  >([]);

  const isFilterSelected = (
    isFilterType: string,
    filterName: ListInputItemOptions | StringInputItemOptions
  ) => {
    if (isFilterType === 'list') {
      return filterState.listInputItem?.[filterName]?.some(
        (item) => item?.selected
      );
    } else if (isFilterType === 'string') {
      return Boolean(filterState.stringInputItem?.[filterName]);
    }
  };
  return (
    <View style={[globalStyles.flexColumn, globalStyles.flex40Percent]}>
      {!hideSort && (
        <TouchableOpacity
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.pV12,
            globalStyles.pH16,
            {
              backgroundColor: selectedListInput.sort
                ? colors['lightTheme'].brandiesBlue10PercentOpacity
                : 'transparent',
            },
          ]}
          onPress={() => {
            updateSelectedListInput({
              list: undefined,
              string: undefined,
              sort: true,
            });
          }}
        >
          <Text
            style={[
              globalStyles.poppinSemiBold16,
              {
                color: selectedListInput.sort
                  ? colors['lightTheme'].crayolaBlue
                  : colors['lightTheme'].textSecondary,
              },
            ]}
          >
            {Strings.SORT}
          </Text>
          {sortField.field && (
            <Icon name="dot-single" type="entypo" color="red" size={32} />
          )}
        </TouchableOpacity>
      )}
      <Text
        style={[
          globalStyles.poppinSemiBold12,
          globalStyles.mT24,
          globalStyles.pH16,
          { color: colors['lightTheme'].textSecondary },
        ]}
      >
        {Strings.FILTERS}
      </Text>

      {
        //@ts-ignore
        <BottomSheetFlatList
          data={totalFilterOptions}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => {
                //@ts-ignore
                if (stringInputItemOptions?.includes(item)) {
                  const stringItem = item as StringInputItemOptions;
                  updateSelectedListInput({
                    list: undefined,
                    string: stringItem,
                    sort: false,
                  });
                } else {
                  const listItem = item as ListInputItemOptions;
                  updateSelectedListInput({
                    string: undefined,
                    list: listItem,
                    sort: false,
                  });
                }
              }}
              style={[
                globalStyles.flexRowAlCenterJcSpaceBetn,
                globalStyles.pV12,
                globalStyles.pL16,
                {
                  backgroundColor: (
                    _.isUndefined(selectedListInput.string)
                      ? item === selectedListInput.list
                      : item === selectedListInput.string
                  )
                    ? colors['lightTheme'].crayolaBlueOpacity10
                    : 'transparent',
                },
              ]}
            >
              <Text
                style={[
                  globalStyles.poppinSemiBold16,
                  {
                    color: (
                      _.isUndefined(selectedListInput.string)
                        ? item === selectedListInput.list
                        : item === selectedListInput.string
                    )
                      ? colors['lightTheme'].crayolaBlue
                      : colors['lightTheme'].textSecondary,
                  },
                ]}
              >
                {item}
              </Text>
              {isFilterSelected(
                /*  @ts-ignore */
                stringInputItemOptions?.includes(item) ? 'string' : 'list',
                item
              ) && (
                <Icon name="dot-single" type="entypo" color="red" size={32} />
              )}
            </TouchableOpacity>
          )}
        />
      }
    </View>
  );
};
