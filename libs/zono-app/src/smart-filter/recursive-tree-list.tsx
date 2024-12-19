import React, { useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import {
  TreeInput,
  getFilters,
  TreeInputItem,
  useAppSelector,
  TreeInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { SVGS } from '../assets';
import { Text } from '../common';
import { colors, globalStyles } from '../styles';
import { TreeFilterIcons } from './tree-filter-icons';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';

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

  const onTreeItemPress = (value: string, id: string) => {
    setOpenTreeRoute((prev) => ({
      ...prev,
      [value]: !prev[value],
    }));

    const updatedData = dataToRender.map((item) => {
      if (item.id === id) {
        if (item.TreeData.length === 0) {
          return {
            ...item,
            selected: true,
          };
        }
      }
      return item;
    });
  };

  const renderRecursiveItem = (item: TreeInput, level = 0) => {
    return (
      <View key={item?.id} style={[level !== 0 && globalStyles.mL16]}>
        {/* Rendering Parent Route */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => onTreeItemPress(item?.value, item?.id)}
          style={[globalStyles.mB14, globalStyles.flexRowAlCenter]}
        >
          {item?.TreeData.length > 0 ? (
            <>
              {openTreeRoute[item?.value] ? (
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
                {openTreeRoute[item?.value] ? (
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
        {openTreeRoute[item?.value] &&
          item?.TreeData.map((child: TreeInput, index) =>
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
