import React, { useCallback, useMemo, useRef } from 'react';
import { ScrollView, View, ViewStyle, StyleProp } from 'react-native';
import { ChipItem, FilterSelectionItemOptions } from '../types';
import { IconTextChip } from '../common/icon-text-chip';
import { colors, globalStyles } from '../styles';
import {
  dispatch,
  getMobileAppliedFilterByScreen,
  getMobileFilterByScreen,
  ListFilterItem,
  MobileSiftScreen,
  TreeFilterInputItem,
  updateMobileAppliedFiltersByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  getSelectedFilterIds,
  getSelectedFilters,
  hasAppliedFilters,
  isListFilterKey,
  isTreeFilterKey,
  updateFilterItem,
} from './helper';
import { isEmpty } from 'lodash';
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

const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface ChipFilterProps {
  screen: MobileSiftScreen;
  filterKey: FilterSelectionItemOptions;
  containerStyle?: StyleProp<ViewStyle>;
  hideUnselectedFilters?: boolean;
  openFilters?: (filter: FilterSelectionItemOptions) => void;
}

const convertFilterKeyToInput = (
  filterKey: FilterSelectionItemOptions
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

export const ChipFilter: React.FC<ChipFilterProps> = ({
  screen,
  filterKey,
  containerStyle,
  hideUnselectedFilters = false,
  openFilters,
}) => {
  const { initializeFilters } = useSmartFilter(screen);

  const initializeFilterInput = convertFilterKeyToInput(filterKey);

  useFocusEffect(
    useCallback(() => {
      initializeFilters(initializeFilterInput);
    }, [screen])
  );

  const scrollViewRef = useRef<ScrollView>(null);

  const { filters, loading } = useAppSelector(getMobileFilterByScreen(screen));
  const applied = useAppSelector(getMobileAppliedFilterByScreen(screen));
  const isAnyAppliedFilterActive = hasAppliedFilters(screen, applied, [
    filterKey,
  ]);

  const showAppliedFilters = useMemo(
    () =>
      hideUnselectedFilters && hasAppliedFilters(screen, applied, [filterKey]),
    [applied, filterKey, hideUnselectedFilters, screen]
  );

  const displayItems: { parentItems: ChipItem[]; childItems: ChipItem[] } =
    useMemo(() => {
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
      }
      return { parentItems, childItems };
    }, [
      JSON.stringify(applied),
      filterKey,
      filters?.listFilter,
      showAppliedFilters,
    ]);

  const filterInputs: ListFilterItem | TreeFilterInputItem | undefined =
    useMemo(() => {
      if (isListFilterKey(filterKey)) {
        return filters?.listFilter?.[filterKey];
      }
      if (isTreeFilterKey(filterKey)) {
        return filters?.treeFilter?.[filterKey];
      }
    }, [filterKey, filters]);

  const items: ChipItem[] = useMemo(() => {
    return (
      filterInputs?.value?.map(({ id, value }) => {
        const iconName = CHIP_FILTER_ICON_MAP[filterKey]?.[id];
        const Icon = iconName ? SVGS[iconName as keyof typeof SVGS] : undefined;
        return {
          id,
          value,
          icon: Icon ? <Icon /> : undefined,
          selected: false,
        };
      }) || []
    );
  }, [filterInputs?.value, filterKey]);

  const selectedIds: string[] = useMemo(() => {
    const selected = getSelectedFilterIds(applied, filterKey);
    if (isEmpty(selected) && filterInputs) {
      const defaultItem = filterInputs?.value?.find(
        ({ isDefault }) => isDefault
      );
      return defaultItem ? [defaultItem.id] : [];
    }
    return selected;
  }, [applied, filterInputs, filterKey]);

  const onPress = useCallback(
    (item: ChipItem) => {
      if (!item.value.includes(filterKey)) {
        if (filterInputs) {
          let updatedItems = [...filterInputs.value];
          updatedItems = updatedItems.map((element) => ({
            ...element,
            selected: element.id === item.id,
          }));
          updateFilterItem(screen, filters, filterKey, {
            ...filterInputs,
            value: updatedItems,
          });
        }
        dispatch(updateMobileAppliedFiltersByScreen({ screen }));
      } else if (openFilters) {
        openFilters(filterKey);
      }
    },
    [filterInputs, filterKey, filters, openFilters, screen]
  );

  const isSelected = useCallback(
    (item: ChipItem) => selectedIds.includes(item.id),
    [selectedIds]
  );

  return loading ? (
    <ChipFilterLoader />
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
        contentContainerStyle={[globalStyles.flexRowAlCenter]}
      >
        {displayItems.parentItems.map((item) => (
          <IconTextChip
            key={item.value}
            item={item}
            containerStyle={[globalStyles.mH4]}
            onPress={onPress}
          />
        ))}
        {displayItems.childItems.map((item) => (
          <IconTextChip
            key={item.value}
            item={item}
            containerStyle={[globalStyles.mH4]}
            onPress={onPress}
          />
        ))}
      </ScrollView>
    </View>
  );
};

const ChipFilterLoader = () =>
  Array(3)
    .fill(0)
    .map((_) => (
      <ShimmerView
        height={ACTUAL_HEIGHT * 0.04}
        width={ACTUAL_WIDTH * 0.206}
        visible={false}
        shimmerStyle={[globalStyles.borderRd24, globalStyles.mH4]}
      />
    ));
