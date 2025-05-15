import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  dispatch,
  Division,
  getSearchKey,
  getWorkspaceId,
  updateSearchKey,
  useAppSelector,
  useLazyGetDivisionsQuery,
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
  usePagination,
} from '@zonofi/zono-app';
import { cloneDeep, groupBy, isEmpty } from 'lodash';
import React from 'react';
import { FlatList, TouchableOpacity, View } from 'react-native';
import { ActivityIndicator } from 'react-native-paper';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Checkbox } from './check-box';
import { isIos } from '@zonofi/common';

interface Props {}
const DIVISION_PER_PAGE = 10;
export const HeadDivisionSelectionModal = React.forwardRef<
  BottomSheetModal,
  Props
>((props, ref) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const snapPoints = React.useMemo(() => ['90%'], []);
  //  hooks
  const { selectedDivision, setSelectedDivision } = useAddProductContext();
  // state data
  const [searchDivList, setSearchDivList] = React.useState<Division[]>([]);
  const [divList, setDivList] = React.useState<Division[]>([]);
  const { paginate, pageNo, nextPage } = usePagination();
  const [lastPageNo, setLastPageNo] = React.useState<number | undefined>();
  const [divisionsAPI, divisionApiRes] = useLazyGetDivisionsQuery();
  const [divisionSearchApi, divisionSearchApiRes] = useLazyGetDivisionsQuery();
  const searchKey = useAppSelector(getSearchKey);
  const [tempSelectedDiv, setTempSelectedDiv] =
    React.useState<Division>(selectedDivision);

  const { top: topInset, bottom: bottomInset } = useSafeAreaInsets();

  const isLoading = React.useMemo(() => {
    const res = searchKey ? divisionSearchApiRes : divisionApiRes;
    return res.isLoading || res.isFetching || res.isUninitialized;
  }, [searchKey, divisionApiRes, divisionSearchApiRes]);

  const divisionGroupedData = React.useMemo(
    () =>
      Object.values(
        groupBy(
          searchKey ? searchDivList : divList,
          (div: Division) => div.headDivision?.id
        )
      ),
    [searchKey, divList, searchDivList]
  );
  // handler
  const onClose = () => {
    setTempSelectedDiv(selectedDivision);
    ref?.current?.dismiss();
  };
  const onCheckBoxPress = React.useCallback(
    (item: Division) => {
      if (tempSelectedDiv.id !== item.id) setTempSelectedDiv(item);
    },
    [tempSelectedDiv.id]
  );

  const onSubmit = () => {
    Promise.resolve()
      .then(() => {
        setSelectedDivision(tempSelectedDiv);
      })
      .finally(() => {
        onClose();
      });
  };

  // End reached handler for pagination
  const handleEndReached = () => {
    if (!isEmpty(divisionApiRes.data?.divisions)) {
      nextPage();
    }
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
            <TouchableOpacity
              key={index}
              style={[globalStyles.flexRowAlCenter, globalStyles.gap16]}
              onPress={() => onCheckBoxPress(subItem)}
            >
              <Checkbox
                id={subItem.id}
                onPress={() => onCheckBoxPress(subItem)}
                isSelected={tempSelectedDiv.id === subItem.id}
              />
              <Text
                style={[
                  globalStyles.ttHovesMedium16,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {subItem.name || 'N / A'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    );
  };

  React.useEffect(() => {
    divisionsAPI({
      workspaceId,
      isNoCache: true,
      pageNo,
      pageSize: DIVISION_PER_PAGE,
    });
  }, [pageNo]);

  React.useEffect(() => {
    divisionSearchApi({
      workspaceId,
      isNoCache: true,
      pageNo: 1,
      pageSize: DIVISION_PER_PAGE,
      searchKey,
    });
  }, [searchKey]);

  React.useEffect(() => {
    if (divisionApiRes.isSuccess && !divisionApiRes.isFetching) {
      const currentPageNo = divisionApiRes.originalArgs?.pageNo;
      if (currentPageNo !== lastPageNo && currentPageNo !== 1) {
        setDivList((prev) => [
          ...prev,
          ...cloneDeep(divisionApiRes.data.divisions),
        ]);
      }
      if (currentPageNo === 1) {
        setDivList(cloneDeep(divisionApiRes.data.divisions));
      }

      setLastPageNo(currentPageNo);
    }
  }, [divisionApiRes]);

  React.useEffect(() => {
    if (divisionSearchApiRes.isSuccess) {
      setSearchDivList(cloneDeep(divisionSearchApiRes.data?.divisions));
    }
  }, [divisionSearchApiRes]);

  React.useEffect(() => {
    paginate(divisionApiRes, divisionApiRes?.data?.divisions, () => {});
  }, [divisionApiRes]);

  React.useEffect(() => {
    setTempSelectedDiv(selectedDivision);
  }, [selectedDivision]);

  return (
    <BottomSheetModalWrapper
      ref={ref}
      index={0}
      snapPoints={snapPoints}
      enableOverDrag={false}
      enableContentPanningGesture={false}
      topInset={topInset}
      handleIndicatorStyle={[
        globalStyles.mB12,
        {
          backgroundColor: colors['lightTheme'].silverSand,
          width: ACTUAL_WIDTH * 0.28,
        },
      ]}
      activeOffsetY={[-300, 300]}
    >
      <View
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].cloudedPearl },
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
                paddingBottom: 5,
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
            placeHolderStyle={[
              globalStyles.height50,
              globalStyles.pV0,
              globalStyles.ttHovesMedium15,
            ]}
          />
        </View>
        <FlatList
          data={divisionGroupedData}
          renderItem={renderListItem}
          extraData={tempSelectedDiv}
          contentContainerStyle={{
            paddingHorizontal: 16,
            paddingBottom: isIos() ? 40 : 25,
          }}
          keyboardShouldPersistTaps={'handled'}
          ListEmptyComponent={() => {
            return isLoading ? (
              <ActivityIndicator
                size={'small'}
                color={colors['lightTheme'].secondaryBlack}
                style={[globalStyles.mT5]}
              />
            ) : (
              <EmptyStateView headerText="No Head Division found" />
            );
          }}
          onEndReachedThreshold={0.3}
          onEndReached={handleEndReached}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </BottomSheetModalWrapper>
  );
});
