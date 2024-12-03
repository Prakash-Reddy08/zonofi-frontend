import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { FlashList } from '@shopify/flash-list/src';
import {
  dispatch,
  Division,
  getSearchKey,
  updateSearchKey,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  AnimatedSearchBar,
  BottomSheetModalHeader,
  BottomSheetModalWrapper,
  colors,
  EmptyStateView,
  globalStyles,
  Strings,
  Text,
  useAddProductContext,
} from '@zonofi/zono-app';
import { groupBy } from 'lodash';
import React from 'react';
import { View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Checkbox } from './check-box';

interface Props {}

export const HeadDivisionSelectionModal = React.forwardRef<
  BottomSheetModal,
  Props
>((props, ref) => {
  const snapPoints = React.useMemo(() => ['90%'], []);
  //  hooks
  const { divisionList, selectedDivisionId, setSelectedDivisionId } =
    useAddProductContext();
  // state data
  const [searchDivList, setSearchDivList] =
    React.useState<Division[]>(divisionList);
  const searchKey = useAppSelector(getSearchKey);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([
    selectedDivisionId,
  ]);

  const { top: topInset, bottom: bottomInset } = useSafeAreaInsets();

  const divisionGroupedData = React.useMemo(
    () =>
      Object.values(
        groupBy(searchDivList, (div: Division) => div.headDivision?.id)
      ),
    [searchDivList]
  );
  const isLoading = false;
  // handler
  const onClose = () => {
    setSelectedIds([selectedDivisionId]);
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

  const onSubmit = () => {
    console.log('selectedId => ', selectedDivisionId, selectedIds);
    Promise.resolve()
      .then(() => {
        setSelectedDivisionId(selectedIds?.[0]);
      })
      .finally(() => {
        onClose();
      });
  };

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
    if (searchKey) {
      const searchData = divisionList.filter((item) => {
        const searchName = item?.name || item.division?.name;
        return searchName?.toLowerCase().includes(searchKey?.toLowerCase());
      });

      setSearchDivList(searchData);
    } else {
      setSearchDivList(divisionList);
    }
  }, [searchKey, divisionList]);

  React.useEffect(() => {
    setSelectedIds([selectedDivisionId]);
  }, [selectedDivisionId]);
  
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
            onPressRightBtn={onSubmit}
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
