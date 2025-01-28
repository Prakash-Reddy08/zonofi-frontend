import React, { memo, useCallback } from 'react';
import { View, TouchableOpacity } from 'react-native';
import {
  TreeFilterKeys,
  TreeFilterInputItem,
  TreeInputData,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';
import { Text } from '../common';
import { colors, globalStyles } from '../styles';
import { FilterItemIcon } from './filter-item-icon';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { FilterViewTitle } from './filter-section-title';
import { FilterItem } from './filter-item';

interface TreeFilterViewProps extends TreeFilterInputItem {
  filterKey: TreeFilterKeys;
  onItemPress: (filterId: TreeFilterKeys, state: TreeFilterInputItem) => void;
}

const updateTreeItem = (
  item: TreeInputData,
  selectedId: string
): TreeInputData => {
  if (item.id === selectedId) {
    return { ...item, selected: !item.selected };
  }
  if (item.data) {
    const updatedItem = {
      ...item,
      data: item.data.map((x) => updateTreeItem(x, selectedId)),
    };
    return updatedItem;
  }
  return item;
};

const TreeFilterView: React.FC<TreeFilterViewProps> = ({
  filterKey,
  value: data,
  multiSelect,
  onItemPress,
}) => {
  const onPress = useCallback(
    (dataId: string) => {
      const updatedData = data.map((item) => updateTreeItem(item, dataId));
      onItemPress(filterKey, { multiSelect, value: updatedData });
    },
    [data, filterKey, multiSelect, onItemPress]
  );

  const renderItem = useCallback(
    ({ item }: { item: TreeInputData }) => {
      return item?.data ? (
        <>
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => onPress(item?.id)}
            style={[
              globalStyles.flexRowAlCenter,
              globalStyles.mV8,
              globalStyles.gap10,
            ]}
            hitSlop={{ left: 5, top: 5, right: 5, bottom: 5 }}
          >
            {item?.selected ? (
              <SVGS.ArrowDownFilled />
            ) : (
              <SVGS.ArrowRightFilled />
            )}
            <Text
              style={[
                globalStyles.ttHovesDemiBold14,
                { color: colors['lightTheme'].black },
              ]}
            >
              {item?.value}
            </Text>
          </TouchableOpacity>
          {item.selected && (
            <View style={[globalStyles.pL10]}>
              {item.data.map((item) => renderItem({ item }))}
            </View>
          )}
        </>
      ) : (
        <View style={[globalStyles.pL10]}>
          <FilterItem
            multiSelect={multiSelect}
            item={item}
            onPress={onPress}
            icon={(value: string) => (
              <FilterItemIcon type={filterKey} value={value} />
            )}
          />
        </View>
      );
    },
    [filterKey, multiSelect, onPress]
  );
  return (
    <>
      <FilterViewTitle title={filterKey} />
      <BottomSheetFlatList
        data={data}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        style={[globalStyles.mR8]}
      />
    </>
  );
};

export const TreeFilter = memo(TreeFilterView);
