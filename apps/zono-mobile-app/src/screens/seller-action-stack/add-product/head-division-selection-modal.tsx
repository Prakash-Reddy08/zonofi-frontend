import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { FlashList } from '@shopify/flash-list/src';
import {
  dispatch,
  Division,
  updateSearchKey
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  BottomSheetModalWrapper,
  colors,
  EmptyStateView,
  globalStyles,
  Strings,
  Text,
  useAddProductContext
} from '@zonofi/zono-app';
import { groupBy } from 'lodash';
import React from 'react';
import { View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BottomSheetModalHeader } from './bottomsheet-modal-header';
import { Checkbox } from './check-box';

interface Props {}

export const HeadDivisionSelectionModal = React.forwardRef<
  BottomSheetModal,
  Props
>((props, ref) => {
  // state data
  const snapPoints = React.useMemo(() => ['90%'], []);
  //  hooks
  const { divisionList } = useAddProductContext();
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);

  const divisionGroupedData = React.useMemo(
    () =>
      Object.values(
        groupBy(divisionList, (div: Division) => div.headDivision?.id)
      ),
    [divisionList]
  );
  const { top: topInset, bottom: bottomInset } = useSafeAreaInsets();
  // handler
  const onClose = () => {
    ref?.current?.dismiss();
  };
  const onCheckBoxPress = React.useCallback(
    (id: string) => {
      if (selectedIds.includes(id)) {
        // const tempFilterIds = selectedIds.filter((sId) => sId !== id);
        // setSelectedIds(tempFilterIds);
      } else {
        setSelectedIds([id]);
      }
    },
    [selectedIds]
  );

  const isLoading = false;
  const renderTitle = (title: string) => {
    return (
      <Text
        style={[
          globalStyles.pV16,
          globalStyles.ttHovesDemiBold10,
          {
            letterSpacing: 1.2,
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {`${title} (HEAD DIVISION)`}
      </Text>
    );
  };

  const renderListItem = ({ item }: { item: Division[] }) => {
    console.log('data ', item);
    return (
      <View>
        {renderTitle(item?.[0]?.headDivision?.name || '-')}
        <View
          style={[
            globalStyles.gap28,
            globalStyles.borderRd12,
            globalStyles.p16,
            {
              backgroundColor: colors['lightTheme'].white,
            },
          ]}
        >
          {item?.map((subItem, index) => (
            <View
              key={index}
              style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}
            >
              <Checkbox
                id={subItem.id}
                onPress={onCheckBoxPress}
                isSelected={selectedIds.includes(subItem.id)}
              />
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  {
                    color: colors['lightTheme'].primaryTextBlack,
                  },
                ]}
              >
                {subItem.name}
              </Text>
            </View>
          ))}
        </View>
      </View>
    );
  };

  React.useEffect(() => {
    if (!selectedIds.length && divisionList.length) {
      setSelectedIds([divisionList[0]?.id]);
    }
  }, [divisionList]);

  return (
    <BottomSheetModalWrapper
      ref={ref}
      index={0}
      snapPoints={snapPoints}
      enableOverDrag={false}
      enableContentPanningGesture={false}
      topInset={topInset}
      bottomInset={bottomInset}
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
            showSearchIcon={true}
            placeholder={Strings.SEARCH}
            hideCancel={true}
          />
        </View>
        <FlashList
          data={divisionGroupedData}
          renderItem={renderListItem}
          estimatedItemSize={20}
          extraData={selectedIds}
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 16,
            paddingBottom: 16,
          }}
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
