import React, { useCallback, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import {
  dispatch,
  TreeInput,
  getFilters,
  TreeInputItem,
  useAppSelector,
  updateTreeInputItem,
  TreeInputItemOptions,
  TreeFilterKeys,
  TreeFilterInputItem,
  TreeInputData,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';
import { Text } from '../common';
import { colors, globalStyles } from '../styles';
import { FilterItemIcon, TreeFilterIcons } from './tree-filter-icons';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import { updateTreeData } from './recursive-tree-helper-functions';
import { FilterViewTitle } from './filter-section-title';
import { FilterItem } from './filter-item';

interface RecursiveTreeListProps {
  treeInputKey: TreeInputItemOptions;
}

export const RecursiveTreeList: React.FC<RecursiveTreeListProps> = ({
  treeInputKey,
}) => {
  const [openTreeRoute, setOpenTreeRoute] = useState<{
    [key: string]: boolean;
  }>({});

  const filterInputs = useAppSelector(getFilters);
  const treeInputItem = filterInputs.treeInputItem as TreeInputItem;
  const dataToRender = treeInputItem?.[treeInputKey];

  const onTreeItemPress = (id: string) => {
    setOpenTreeRoute((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));

    const updatedData = updateTreeData(dataToRender, id);
    dispatch(
      updateTreeInputItem({
        value: updatedData,
        key: treeInputKey,
      })
    );
  };

  const renderRecursiveItem = (item: TreeInput, level = 0) => {
    return (
      <View key={item?.id} style={[level !== 0 && globalStyles.mL16]}>
        {/* Rendering Parent Route */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => onTreeItemPress(item?.id)}
          style={[globalStyles.mB14, globalStyles.flexRowAlCenter]}
          hitSlop={{ left: 5, top: 5, right: 5, bottom: 5 }}
        >
          {item?.TreeData?.length > 0 ? (
            <>
              {openTreeRoute[item?.id] ? (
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
            </>
          ) : (
            <>
              <View style={[globalStyles.mH8]}>
                {item?.selected ? (
                  <SVGS.SquareSelected
                    //@ts-ignore
                    width={15}
                    height={15}
                  />
                ) : (
                  <SVGS.SquareUnselected
                    //@ts-ignore
                    width={15}
                    height={15}
                  />
                )}
              </View>
              <TreeFilterIcons
                treeInputKey={treeInputKey}
                value={item?.value}
              />
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {item?.value}
              </Text>
            </>
          )}
        </TouchableOpacity>

        {/* Rendering child TreeData recursively */}
        {openTreeRoute[item?.id] &&
          item?.TreeData?.map((child: TreeInput, index) =>
            renderRecursiveItem(child, level + 1)
          )}
      </View>
    );
  };

  return (
    <>
      <Text
        style={[
          globalStyles.ttHovesDemiBold12,
          globalStyles.mV16,
          globalStyles.letterSpaceOneAndtwoTenth,
          { color: colors['lightTheme'].textPrimary },
        ]}
      >
        {treeInputKey?.toUpperCase()}
      </Text>
      <BottomSheetFlatList
        data={dataToRender}
        renderItem={({ item }) => renderRecursiveItem(item, 0)}
        showsVerticalScrollIndicator={false}
        style={[globalStyles.mR8]}
        keyExtractor={(_, index) => `${index}`}
      />
    </>
  );
};

interface TreeFilterViewProps extends TreeFilterInputItem {
  filterKey: TreeFilterKeys;
  onItemPress: (filterId: TreeFilterKeys, state: TreeFilterInputItem) => void;
}

const updateTreeItem = (
  item: TreeInputData,
  selectedId: string | number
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

export const TreeFilterView: React.FC<TreeFilterViewProps> = ({
  filterKey,
  value: data,
  multiSelect,
  onItemPress,
}) => {
  const onPress = useCallback(
    (dataId: string | number) => {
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
