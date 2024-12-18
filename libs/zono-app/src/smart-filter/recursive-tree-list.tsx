import React, { useState } from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import {
  TreeInput,
  getFilters,
  TreeInputItem,
  useAppSelector,
  TreeInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { hash } from '@zonofi/common';
import { PNGS, SVGS } from '../assets';
import { Avatar, Text } from '../common';
import { colors, globalStyles } from '../styles';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';

interface RecursiveTreeListProps {
  treeInputKey: TreeInputItemOptions;
}

export const RecursiveTreeList: React.FC<RecursiveTreeListProps> = ({
  treeInputKey,
}) => {
  const backGrounds = colors.lightTheme.avatarRandomColors;
  const [openTreeRoute, setOpenTreeRoute] = useState<{
    [key: string]: boolean;
  }>({});

  const filterInputs = useAppSelector(getFilters);
  const treeInputItem = filterInputs.treeInputItem as TreeInputItem;
  const dataToRender = treeInputItem?.[treeInputKey];

  const onTreeItemPress = (value: string) => {
    setOpenTreeRoute((prev) => ({
      ...prev,
      [value]: !prev[value],
    }));
  };

  const renderRecursiveItem = (item: TreeInput, level = 0) => {
    const isParentEmpty = item?.TreeData.length === 0 && level === 0;
    const bgColor = backGrounds[hash(item?.value, backGrounds.length)];

    return (
      <View key={item?.id} style={[level != 0 && globalStyles.mL16]}>
        {/* Rendering Parent Route */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => onTreeItemPress(item?.value)}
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
              {isParentEmpty &&
                (treeInputKey === TreeInputItemOptions.threadRoutes ? (
                  <View
                    style={[
                      globalStyles.WH26,
                      globalStyles.borderRd100,
                      globalStyles.mR8,
                      globalStyles.alCentJcCenter,
                      { backgroundColor: bgColor },
                    ]}
                  >
                    <Image
                      //@ts-ignore
                      source={PNGS.RouteFile}
                      style={[globalStyles.threadFilterRoutes]}
                      resizeMode="contain"
                    />
                  </View>
                ) : (
                  <Avatar
                    size={26}
                    styles={[globalStyles.mR8]}
                    title={item?.value}
                    labelStyles={[
                      globalStyles.ttHovesMedium10,
                      { color: colors['lightTheme'].black },
                    ]}
                  />
                ))}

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
          item?.TreeData.map((child: any, index) =>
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
