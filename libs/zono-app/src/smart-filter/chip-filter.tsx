import React, { useCallback, useMemo, useRef } from 'react';
import { ScrollView, View, ViewStyle, StyleProp } from 'react-native';
import { ChipItem, FilterSelectionItemOptions } from '../types';
import { colors, globalStyles } from '../styles';
import {
  dispatch,
  getMobileAppliedFilterByScreen,
  getMobileFilterByScreen,
  ListFilterItem,
  MobileSiftScreen,
  TreeFilterInputItem,
  TreeInputData,
  updateMobileAppliedFiltersByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  getSelectedFilters,
  handleSelectListInput,
  handleSelectTreeInput,
  hasAppliedFilters,
  isListFilterKey,
  isTreeFilterKey,
  updateFilterItem,
} from './helper';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  CHIP_FILTER_ICON_MAP,
} from '../constants';
import { InitializeFiltersInput, useSmartFilter } from './use-smart-filter';
import { useFocusEffect } from '@react-navigation/native';
import { SVGS } from '../assets';
import { ChipFilterItem } from './chip-filter-item';
import { Divider } from 'react-native-paper';
import { isEmpty } from 'lodash';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface ChipFilterProps {
  screen: MobileSiftScreen;
  filterKey: FilterSelectionItemOptions;
  containerStyle?: StyleProp<ViewStyle>;
  loaderStyle?: StyleProp<ViewStyle>;
  hideUnselectedFilters?: boolean;
  openFilters?: (filter: FilterSelectionItemOptions) => void;
  chipFilterItemStyle?: ViewStyle;
}

interface DisplayFilters {
  parentItems: ChipItem[];
  childItems: ChipItem[];
}

const convertFilterKeyToInput = (
  filterKey: FilterSelectionItemOptions,
): InitializeFiltersInput => {
  const input: InitializeFiltersInput = {};
  if (isListFilterKey(filterKey)) {
    input.listFilterFields = [filterKey];
  }
  return input;
};

const FilterIcon: React.FC<{
  filterKey: FilterSelectionItemOptions;
  id: string;
}> = ({ filterKey, id }) => {
  const iconName = CHIP_FILTER_ICON_MAP[filterKey]?.[id];
  const Icon = iconName ? SVGS[iconName as keyof typeof SVGS] : undefined;
  if (Icon) return <Icon />;
  return null;
};

const handleTreeFilter = (
  input: TreeInputData[],
  parentItems: ChipItem[],
  childItems: ChipItem[],
) => {
  childItems.length = 0;
  for (const { id, value, selected, data = [] } of input) {
    if (data.length && selected) {
      parentItems.push({
        id,
        value,
        selected,
        isParent: true,
      });
      handleTreeFilter(data, parentItems, childItems);
      break;
    } else {
      childItems.push({
        id,
        value,
        selected,
        isParent: data.length !== 0,
      });
    }
  }
};

const deselectIds = (data: TreeInputData[], ids: string[]): TreeInputData[] => {
  return data.map((x) => ({
    ...x,
    selected: ids.includes(x.id) ? false : x.selected,
    data: x.data ? deselectIds(x.data, ids) : undefined,
  }));
};

const handleDeselectItems = (
  data: TreeFilterInputItem,
  items: DisplayFilters,
  selectedId: string,
): TreeFilterInputItem => {
  const { parentItems, childItems } = items;
  const index = !isEmpty(selectedId)
    ? parentItems.findIndex((x) => x.id === selectedId)
    : -1;
  const allIds =
    index === -1
      ? childItems.map((x) => x.id)
      : [
          ...parentItems.slice(index).map((x) => x.id),
          ...childItems.map((x) => x.id),
        ];
  const { value } = data;
  const updated = deselectIds(value, allIds);
  return { ...data, value: updated };
};

export const ChipFilter: React.FC<ChipFilterProps> = ({
  screen,
  filterKey,
  containerStyle,
  hideUnselectedFilters = false,
  openFilters,
  chipFilterItemStyle,
  loaderStyle = { ...globalStyles.flexRowAlCenter },
}) => {
  const { initializeFilters } = useSmartFilter(screen);

  const initializeFilterInput = convertFilterKeyToInput(filterKey);

  useFocusEffect(
    useCallback(() => {
      initializeFilters(initializeFilterInput);
    }, [screen]),
  );

  const scrollViewRef = useRef<ScrollView>(null);

  const { filters, loading } = useAppSelector(getMobileFilterByScreen(screen));
  const applied = useAppSelector(getMobileAppliedFilterByScreen(screen));

  const showAppliedFilters = useMemo(
    () =>
      hideUnselectedFilters && hasAppliedFilters(screen, applied, [filterKey]),
    [applied, filterKey, hideUnselectedFilters, screen],
  );

  const displayItems: DisplayFilters = useMemo(() => {
    const parentItems: ChipItem[] = [];
    const childItems: ChipItem[] = [];
    if (showAppliedFilters) {
      const selectedFilters = getSelectedFilters(applied, filterKey)?.[0];
      if (selectedFilters) {
        childItems.push({
          id: selectedFilters.id,
          value: `${filterKey} : ${selectedFilters.value}`,
          icon: <FilterIcon filterKey={filterKey} id={selectedFilters.id} />,
          selected: true,
        });
      } else {
        childItems.push({
          id: '',
          value: `${filterKey} : All`,
          selected: true,
        });
      }
    } else if (isListFilterKey(filterKey)) {
      const items = filters?.listFilter?.[filterKey]?.value;
      if (items) {
        items.forEach(({ id, value, selected }) => {
          childItems.push({
            id,
            value,
            icon: <FilterIcon filterKey={filterKey} id={id} />,
            selected,
          });
        });
      }
    } else if (isTreeFilterKey(filterKey)) {
      const items = filters?.treeFilter?.[filterKey]?.value;
      if (items) {
        handleTreeFilter(items, parentItems, childItems);
        const allItem = {
          id: '',
          value: 'All',
          selected: childItems.every((x) => !x.selected),
          isParent: false,
        };
        childItems.unshift(allItem);
      }
    }
    return { parentItems, childItems };
  }, [JSON.stringify(applied), filterKey, filters, showAppliedFilters]);

  const onPress = useCallback(
    (item: ChipItem) => {
      let updatedData: ListFilterItem | TreeFilterInputItem | undefined =
        undefined;
      if (showAppliedFilters && openFilters) {
        openFilters(filterKey);
      } else if (isListFilterKey(filterKey)) {
        const listFilter = filters.listFilter?.[filterKey];
        if (listFilter) {
          updatedData = handleSelectListInput(listFilter, item.id, false);
        }
      } else if (isTreeFilterKey(filterKey)) {
        const treeFilter = filters.treeFilter?.[filterKey];
        if (treeFilter) {
          if (item.id === '' || (item.isParent && item.selected)) {
            updatedData = handleDeselectItems(
              treeFilter,
              displayItems,
              item.id,
            );
          } else {
            updatedData = handleSelectTreeInput(treeFilter, item.id);
          }
        }
      }

      if (updatedData) {
        updateFilterItem(screen, filters, filterKey, updatedData);
        dispatch(updateMobileAppliedFiltersByScreen({ screen }));
      }
    },
    [displayItems, filterKey, filters, openFilters, screen, showAppliedFilters],
  );

  return loading ? (
    <View style={loaderStyle}>
      <ChipFilterLoader />
    </View>
  ) : (
    <View
      style={[
        { backgroundColor: colors['lightTheme'].background },
        globalStyles.pH12,
        globalStyles.pV10,
        globalStyles.pT12,
        containerStyle,
      ]}
    >
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[
          globalStyles.flexRowAlCenter,
          globalStyles.gap8,
        ]}
      >
        {displayItems.parentItems.map((item) => (
          <ChipFilterItem
            key={item.id}
            item={item}
            onPress={onPress}
            chipFilterItemStyle={chipFilterItemStyle}
          />
        ))}
        {displayItems.parentItems.length !== 0 && (
          <Divider
            style={[
              globalStyles.width1,
              globalStyles.height32,
              { backgroundColor: colors['lightTheme'].gainsboro },
            ]}
          />
        )}
        {displayItems.childItems.map((item) => (
          <ChipFilterItem
            key={item.id}
            item={item}
            onPress={onPress}
            chipFilterItemStyle={chipFilterItemStyle}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const ChipFilterLoader = () =>
  Array(4)
    .fill(0)
    .map((_, index) => (
      <ShimmerView
        key={index}
        height={ACTUAL_HEIGHT * 0.04}
        width={ACTUAL_WIDTH * 0.206}
        visible={false}
        shimmerStyle={[globalStyles.borderRd24, globalStyles.mH4]}
      />
    ));
