import React, { Fragment, memo, useCallback } from 'react';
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
import { handleSelectTreeInput } from './helper';
import Icon from 'react-native-easy-icon';

interface TreeFilterViewProps extends TreeFilterInputItem {
  filterKey: TreeFilterKeys;
  onItemPress: (filterId: TreeFilterKeys, state: TreeFilterInputItem) => void;
  showTitle?: boolean;
  expandAll?: boolean;
}

const TreeFilterView: React.FC<TreeFilterViewProps> = ({
  filterKey,
  value: data,
  applyParent,
  onItemPress,
  showTitle = true,
  expandAll = false,
}) => {
  const onPress = useCallback(
    (dataId: string) => {
      const updatedData = handleSelectTreeInput(
        { applyParent, value: data },
        dataId
      );
      onItemPress(filterKey, updatedData);
    },
    [data, filterKey, applyParent, onItemPress]
  );

  const renderItem = useCallback(
    ({ item }: { item: TreeInputData }) => {
      const isExpandable = !!item?.data;
      const isExpanded = expandAll || item?.selected;
      if (isExpandable) {
        return (
          <Fragment key={item.id}>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={() => onPress(item?.id)}
              style={[
                globalStyles.flexRowAlCenter,
                globalStyles.mV8,
                globalStyles.gap4,
              ]}
              hitSlop={{ left: 5, top: 5, right: 5, bottom: 5 }}
            >
              {isExpanded ? (
                <SVGS.ArrowDownFilled />
              ) : (
                <SVGS.ArrowRightFilled />
              )}

              {applyParent && (
                <Icon
                  type="material-community"
                  name={
                    item?.selected
                      ? 'checkbox-marked'
                      : 'checkbox-blank-outline'
                  }
                  color={
                    item?.selected
                      ? colors['lightTheme'].black
                      : colors['lightTheme'].grey75Opacity
                  }
                  size={18}
                />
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

            {isExpanded && (
              <View
                style={applyParent ? [globalStyles.pL20] : [globalStyles.pL10]}
                key={item.id}
              >
                {item?.data?.map((child) => renderItem({ item: child }))}
              </View>
            )}
          </Fragment>
        );
      }

      return (
        <View style={[globalStyles.pL10]}>
          <FilterItem
            multiSelect={true}
            item={item}
            onPress={onPress}
            icon={(value: string) => (
              <FilterItemIcon type={filterKey} value={value} />
            )}
          />
        </View>
      );
    },
    [applyParent, filterKey, onPress, expandAll]
  );

  return (
    <>
      {showTitle && <FilterViewTitle title={filterKey} />}
      <BottomSheetFlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        style={[globalStyles.mR8]}
      />
    </>
  );
};

export const TreeFilter = memo(TreeFilterView);
