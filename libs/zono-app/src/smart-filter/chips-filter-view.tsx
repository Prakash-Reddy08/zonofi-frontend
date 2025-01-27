import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { ScrollView, View, ViewStyle, StyleProp } from 'react-native';
import { ChipItem, FilterSelectionItemOptions } from '../types';
import { IconTextChip } from '../common/icon-text-chip';
import { colors, globalStyles } from '../styles';
import {
  dispatch,
  getMobileAppliedFilterByScreen,
  getMobileFilterByScreen,
  MobileSiftScreen,
  updateMobileAppliedFiltersByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  getSelectedMobileFilterIds,
  hasAppliedFilters,
  isListFilterKey,
  isTreeFilterKey,
  updateFilterItem,
} from '.';
import { isEmpty } from 'lodash';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  CHIP_FILTER_ICON_MAP,
} from '../constants';
import { InitializeFiltersInput, useFilter } from './use-smart-filter';
import { useFocusEffect } from '@react-navigation/native';
import { SVGS } from '../assets';

const ShimmerView = createShimmerPlaceholder(LinearGradient);
interface ChipsFilterView {
  selectedIds: string[];
  chipsList: ChipItem[];
  onPress: (item: ChipItem) => void;
}

export const ChipsFilterView: React.FC<ChipsFilterView> = ({
  selectedIds,
  chipsList,
  onPress,
}) => {
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    const selectedItem = chipsList.find((item) =>
      Array.isArray(item.id)
        ? item.id.some((id) => selectedIds.includes(id))
        : selectedIds.includes(item.id)
    );

    if (selectedItem && scrollViewRef.current) {
      const index = chipsList.indexOf(selectedItem);

      scrollViewRef.current.scrollTo({
        x: index * 100,
        animated: true,
      });
    }
  }, [selectedIds, chipsList]);

  return (
    <View
      style={[
        { backgroundColor: colors['lightTheme'].background },
        globalStyles.pH12,
        globalStyles.pV10,
        globalStyles.pT12,
      ]}
    >
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[globalStyles.flexRow]}
      >
        {chipsList.map((item) => (
          <IconTextChip
            key={item.value}
            item={item}
            isSelected={
              Array.isArray(item.id)
                ? item.id.some((id) => selectedIds.includes(id))
                : selectedIds.includes(item.id)
            }
            containerStyle={[globalStyles.mH4]}
            onPress={onPress}
          />
        ))}
      </ScrollView>
    </View>
  );
};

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

export const ChipFilter: React.FC<ChipFilterProps> = ({
  screen,
  filterKey,
  containerStyle,
  hideUnselectedFilters = false,
  openFilters,
}) => {
  const { initializeFilters } = useFilter(screen);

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

  const filterInputs = useMemo(() => {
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
        const iconName = CHIP_FILTER_ICON_MAP?.[filterKey]?.[id];
        const Icon = iconName ? SVGS[iconName as keyof typeof SVGS] : undefined;
        return {
          id,
          value,
          icon: Icon ? <Icon /> : undefined,
        };
      }) || []
    );
  }, [filterInputs]);

  const selectedIds: string[] = useMemo(() => {
    const selected = getSelectedMobileFilterIds(applied, filterKey);
    if (isEmpty(selected) && filterInputs) {
      const defaultItem = filterInputs?.value?.find(
        ({ isDefault }) => isDefault
      );
      return defaultItem ? [defaultItem.id] : [];
    }
    return selected;
  }, [applied, filterInputs, filterKey]);

  const isShowChipFilters = React.useMemo(
    () => hideUnselectedFilters && !isAnyAppliedFilterActive,
    [hideUnselectedFilters, isAnyAppliedFilterActive]
  );

  const onPress = useCallback(
    (item: ChipItem) => {
      if (isShowChipFilters) {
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
    [filterInputs, filterKey, filters, isShowChipFilters, openFilters, screen]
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
        {items
          .filter((item) => isShowChipFilters || isSelected(item))
          .map((item) => (
            <IconTextChip
              key={item.value}
              item={item}
              isSelected={isSelected(item)}
              containerStyle={[globalStyles.mH4]}
              onPress={onPress}
              filterKey={!isShowChipFilters ? filterKey : undefined}
            />
          ))}
      </ScrollView>
    </View>
  );
};

export const ChipFilterLoader = () =>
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
