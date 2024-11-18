import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  BottomSheetModalWrapper,
  colors,
  EmptyStateView,
  globalStyles,
  SectionList,
  Strings,
  Text,
} from '@zonofi/zono-app';
import React from 'react';
import { View } from 'react-native';
import { BottomSheetModalHeader } from './bottomsheet-modal-header';
import { dispatch, updateSearchKey } from '@zonofi/seller-rtk-store';
import { ActivityIndicator } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';

interface Props {}
const straightData = [
  { id: '1', name: 'Alice Johnson', group: 'A' },
  { id: '2', name: 'Bob Smith', group: 'B' },
  { id: '3', name: 'Catherine Brown', group: 'C' },
  { id: '4', name: 'David Wilson', group: 'D' },
  { id: '5', name: 'Evelyn Martinez', group: 'A' },
  { id: '6', name: 'Franklin Garcia', group: 'B' },
  { id: '7', name: 'Grace Davis', group: 'C' },
  { id: '8', name: 'Henry Rodriguez', group: 'D' },
  { id: '9', name: 'Isabella Miller', group: 'A' },
  { id: '10', name: 'Jacob Lopez', group: 'B' },
  { id: '11', name: 'Kimberly Gonzalez', group: 'C' },
  { id: '12', name: 'Liam Perez', group: 'D' },
  { id: '13', name: 'Mia Clark', group: 'A' },
  { id: '14', name: 'Nathan Lewis', group: 'B' },
  { id: '15', name: 'Olivia Walker', group: 'C' },
  { id: '16', name: 'Patrick Hall', group: 'D' },
  { id: '17', name: 'Quinn Allen', group: 'A' },
  { id: '18', name: 'Rachel Young', group: 'B' },
  { id: '19', name: 'Samuel Hernandez', group: 'C' },
  { id: '20', name: 'Tiffany King', group: 'D' },
  { id: '21', name: 'Uma Wright', group: 'A' },
  { id: '22', name: 'Victor Scott', group: 'B' },
  { id: '23', name: 'Wendy Green', group: 'C' },
  { id: '24', name: 'Xander Adams', group: 'D' },
  { id: '25', name: 'Yvonne Baker', group: 'A' },
  { id: '26', name: 'Zachary Campbell', group: 'B' },
  { id: '27', name: 'Amber Mitchell', group: 'C' },
  { id: '28', name: 'Brian Carter', group: 'D' },
  { id: '29', name: 'Chloe Evans', group: 'A' },
  { id: '30', name: 'Dylan Sanchez', group: 'B' },
  { id: '31', name: 'Ella Reed', group: 'C' },
  { id: '32', name: 'Finn Bell', group: 'D' },
  { id: '33', name: 'Gabriella Ward', group: 'A' },
  { id: '34', name: 'Hudson Rivera', group: 'B' },
  { id: '35', name: 'Isla Torres', group: 'C' },
  { id: '36', name: 'James Morgan', group: 'D' },
  { id: '37', name: 'Kaitlyn Cooper', group: 'A' },
  { id: '38', name: 'Landon Flores', group: 'B' },
  { id: '39', name: 'Mason Foster', group: 'C' },
  { id: '40', name: 'Nora Powell', group: 'D' },
];
const mockData = [
  {
    title: 'A',
    data: [
      { id: '1', name: 'Alice Johnson', group: 'A' },
      { id: '5', name: 'Evelyn Martinez', group: 'A' },
      { id: '9', name: 'Isabella Miller', group: 'A' },
      { id: '13', name: 'Mia Clark', group: 'A' },
      { id: '17', name: 'Quinn Allen', group: 'A' },
      { id: '21', name: 'Uma Wright', group: 'A' },
      { id: '25', name: 'Yvonne Baker', group: 'A' },
      { id: '29', name: 'Chloe Evans', group: 'A' },
      { id: '33', name: 'Gabriella Ward', group: 'A' },
      { id: '37', name: 'Kaitlyn Cooper', group: 'A' },
    ],
  },
  {
    title: 'B',
    data: [
      { id: '2', name: 'Bob Smith', group: 'B' },
      { id: '6', name: 'Franklin Garcia', group: 'B' },
      { id: '10', name: 'Jacob Lopez', group: 'B' },
      { id: '14', name: 'Nathan Lewis', group: 'B' },
      { id: '18', name: 'Rachel Young', group: 'B' },
      { id: '22', name: 'Victor Scott', group: 'B' },
      { id: '26', name: 'Zachary Campbell', group: 'B' },
      { id: '30', name: 'Dylan Sanchez', group: 'B' },
      { id: '34', name: 'Hudson Rivera', group: 'B' },
      { id: '38', name: 'Landon Flores', group: 'B' },
    ],
  },
  {
    title: 'C',
    data: [
      { id: '3', name: 'Catherine Brown', group: 'C' },
      { id: '7', name: 'Grace Davis', group: 'C' },
      { id: '11', name: 'Kimberly Gonzalez', group: 'C' },
      { id: '15', name: 'Olivia Walker', group: 'C' },
      { id: '19', name: 'Samuel Hernandez', group: 'C' },
      { id: '23', name: 'Wendy Green', group: 'C' },
      { id: '27', name: 'Amber Mitchell', group: 'C' },
      { id: '31', name: 'Ella Reed', group: 'C' },
      { id: '35', name: 'Isla Torres', group: 'C' },
      { id: '39', name: 'Mason Foster', group: 'C' },
    ],
  },
  {
    title: 'D',
    data: [
      { id: '4', name: 'David Wilson', group: 'D' },
      { id: '8', name: 'Henry Rodriguez', group: 'D' },
      { id: '12', name: 'Liam Perez', group: 'D' },
      { id: '16', name: 'Patrick Hall', group: 'D' },
      { id: '20', name: 'Tiffany King', group: 'D' },
      { id: '24', name: 'Xander Adams', group: 'D' },
      { id: '28', name: 'Brian Carter', group: 'D' },
      { id: '32', name: 'Finn Bell', group: 'D' },
      { id: '36', name: 'James Morgan', group: 'D' },
      { id: '40', name: 'Nora Powell', group: 'D' },
    ],
  },
];

export const HeadDivisionSelectionModal = React.forwardRef<
  BottomSheetModal,
  Props
>((props, ref) => {
  const snapPoints = React.useMemo(() => ['90%'], []);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const onClose = () => {
    ref?.current?.dismiss();
  };
  const onCheckBoxPress = React.useCallback(
    (id: string) => {
      if (selectedIds.includes(id)) {
        const tempFilterIds = selectedIds.filter((sId) => sId !== id);
        setSelectedIds(tempFilterIds);
      } else {
        setSelectedIds((prev) => [...prev, id]);
      }
    },
    [selectedIds]
  );

  const isLoading = false;
  const renderListItem = ({
    item,
  }: {
    item: { id: string; name: string; group: string }[];
  }) => {
    return (
      <View style={[globalStyles.borderRd12, globalStyles.p16]}>
        {item.map((subItem, index) => (
          <View key={index}>
            <Checkbox
              item={subItem}
              onPress={onCheckBoxPress}
              isSelected={selectedIds.includes(subItem.id)}
            />
          </View>
        ))}
      </View>
    );
  };
  const renderTitle = ({ item }: { item: string }) => {
    return (
      <Text
        style={[
          globalStyles.p16,
          globalStyles.ttHovesDemiBold10,
          {
            letterSpacing: 1.2,
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {`${item} (HEAD DIVISION)`}
      </Text>
    );
  };
  return (
    <BottomSheetModalWrapper
      ref={ref}
      index={0}
      snapPoints={snapPoints}
      enableOverDrag={false}
      enableContentPanningGesture={false}
      handleIndicatorStyle={[
        globalStyles.mB12,
        {
          backgroundColor: colors['lightTheme'].silverSand,
          width: ACTUAL_WIDTH * 0.28,
        },
      ]}
    >
      <View
        style={[
          globalStyles.flex1,
          {
            backgroundColor: colors['lightTheme'].cloudedPearl,
          },
        ]}
      >
        <View style={[{ backgroundColor: colors['lightTheme'].white }]}>
          <BottomSheetModalHeader
            isContainerFlex={false}
            onClose={onClose}
            headerText={Strings.HEAD_DIVISION_DIV}
            headerStyle={{ minWidth: ACTUAL_WIDTH * 0.4 }}
            rightBtnText={Strings.DONE}
            isRightBtn={true}
            onPressRightBtn={() => {}}
            containerStyle={[
              {
                borderBottomWidth: 0,
                paddingBottom: 0,
              },
            ]}
          />
          <AnimatedSearchBar
            onPress={() => {
              dispatch(updateSearchKey(''));
              onClose();
            }}
            placeholder={Strings.SEARCH_CATEGORY}
            hideCancel={true}
          />
        </View>
        <SectionList
          data={mockData}
          renderListItem={renderListItem}
          renderTitle={renderTitle}
          estimatedItemSize={20}
          extraData={selectedIds}
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps={'handled'}
          ListEmptyComponent={() => {
            return isLoading ? (
              <ActivityIndicator
                size={'large'}
                color={colors['lightTheme'].secondaryBlack}
                style={[globalStyles.mT5]}
              />
            ) : (
              <EmptyStateView headerText="No Head Division found" />
            );
          }}
        />
      </View>
    </BottomSheetModalWrapper>
  );
});

interface CheckboxProps {
  isSelected: boolean;
  item: any;
  onPress: (item: any) => void;
}

const Checkbox: React.FC<CheckboxProps> = ({ isSelected, item, onPress }) => {
  return (
    <TouchableOpacity
      style={[globalStyles.flexRow, globalStyles.gap16]}
      onPress={() => onPress(item)}
    >
      <View>
        {isSelected ? (
          <Icon
            name={'checkcircle'}
            type="antdesign"
            color={colors['lightTheme'].brandiesBlue}
            size={20}
          />
        ) : (
          <View
            style={[
              globalStyles.borderWidth2,
              globalStyles.borderRd100,
              {
                backgroundColor: 'transparent',
                width: 20,
                height: 20,
                borderColor: colors['lightTheme'].midGrey,
              },
            ]}
          />
        )}
      </View>
    </TouchableOpacity>
  );
};
