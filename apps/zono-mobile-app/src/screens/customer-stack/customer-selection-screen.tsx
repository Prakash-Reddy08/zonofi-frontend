import { FlashList } from '@shopify/flash-list/src';
import {
  ListInputItemOptions,
  dispatch,
  getAppliedFilters,
  getUserData,
  updateSelectedPrincipal,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetAllAssignedCustomersQuery,
  useLazyGetCustomerListQuery,
  useLazyGetFilterDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  CustomerCard,
  CustomerSearchModal,
  EmptyStateView,
  InviteUserType,
  RNSmartFilter,
  SVGS,
  Strings,
  Text,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  globalStyles,
  usePagination,
} from '@zonofi/zono-app';
import React, { useState, useEffect, useCallback } from 'react';
import { RefreshControl, ScrollView, StatusBar, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { isEmpty } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { QuickLinksStackNavProps } from '@zonofi/zono-app';
import { useFocusEffect } from '@react-navigation/native';
import { BackHandler } from 'react-native';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CustomerSelectionScreen: React.FC<
  QuickLinksStackNavProps<'CustomerSelectionScreen'>
> = ({ navigation, route }) => {
  const { workspaceId, inviteId } = useAppSelector(getUserData);
  const [refreshing, setRefreshing] = useState(false);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const [fetchAssignedCustomers, fetchAssignedCustomersResponse] =
    useLazyGetAllAssignedCustomersQuery();
  const [fetchCustomers, fetchCustomersResponse] =
    useLazyGetCustomerListQuery();
  const [divisionFetch] = useLazyGetFilterDivisionsQuery();

  const [DATA, setDATA] = useState([]);

  const loggedInUserType = useGetLoggedInUserType();
  const isSales = loggedInUserType === InviteUserType.SALES_LOWER;

  const pageSize = 20;
  const navigationScreen = ZONOAPPROUTES.LEDGER_SCREEN;
  const checkinBottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const searchModalRef = React.useRef<BottomSheetModal>(null);
  const filterModalRef = React.useRef<BottomSheetModal>(null);

  const onCheckInModalPress = () =>
    checkinBottomSheetModalRef?.current?.present();
  const onSearchModalPress = () => searchModalRef?.current?.present();
  const showFilter = () => filterModalRef.current?.present();
  const updateRefresh = (val: boolean) => setRefreshing(val);
  const [lastPageNo, setLastPageNo] = useState(null);

  const [loading, setLoading] = useState(false);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const goBackHandler = React.useCallback(() => {
    dispatch(
      updateSelectedPrincipal({
        principalWorkspaceId: '',
        inviteId: '',
        customerName: '',
        id: '',
        workspaceId: '',
      })
    );
    navigation.canGoBack() && navigation.goBack();
  }, [navigation]);

  const fetchCustomersData = async () => {
    setLoading(true);
    const selectedDivisions =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.divisions]?.filter(
        (x) => x.selected
      );

    const statusCode =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.customerStatus
      ]?.filter((x) => x.selected);

    let statusArray: boolean[] = [];
    statusCode?.forEach((x) => {
      if (x.value === 'Unlocked') {
        statusArray = [...statusArray, true];
      } else if (x.value === 'Locked') {
        statusArray = [...statusArray, false];
      }
    });

    let isActive: number;
    if (statusArray?.length > 0) {
      const regexPattern = new RegExp('true');
      isActive = regexPattern.test(statusArray.join('')) ? 1 : 0;
    }

    const onBoardingStatus =
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[
        ListInputItemOptions.onboardingStatus
      ]?.filter((x) => x.selected);

    let onboardingStatus: string;
    onBoardingStatus?.forEach((x) => {
      if (x.value === 'Not Invited') {
        onboardingStatus = 'N';
      } else if (x.value === 'Invited') {
        onboardingStatus = 'P';
      } else if (x.value === 'Accepted') {
        onboardingStatus = 'A';
      }
    });

    let payload: any = {
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
    };

    if (statusArray?.length > 0) {
      payload = { ...payload, isActive };
    }
    if (selectedDivisions?.length > 0) {
      payload = {
        ...payload,
        divisionIds: selectedDivisions.map((x) => x.id),
      };
    }
    if (onboardingStatus) {
      payload = { ...payload, onboardingStatus };
    }
    await fetchCustomers(payload);
    setLoading(false);
  };

  const fetchAssignedCustomersData = () => {
    fetchAssignedCustomers({
      workspaceId: workspaceId,
      teamMemberId: inviteId,
    });
  };

  const getCustomerDivisions = () => {
    divisionFetch({
      workspaceId: workspaceId,
      pageNo: pageNo,
      dispatchFilter: true,
    });
  };

  useEffect(() => {
    setRefreshing(false);
    if (isSales) {
      if (
        fetchAssignedCustomersResponse.isSuccess &&
        fetchAssignedCustomersResponse?.data?.data
      ) {
        setDATA(fetchAssignedCustomersResponse.data.data);
      }
    } else {
      if (
        !config.loading &&
        !config.paginatedLoading &&
        !fetchCustomersResponse.isFetching &&
        fetchCustomersResponse.data?.customers
      ) {
        const currentPageNo = fetchCustomersResponse.originalArgs?.pageNo;

        setDATA((prevData) => {
          if (currentPageNo === 1) {
            return fetchCustomersResponse.data?.customers;
          } else {
            if (currentPageNo !== lastPageNo) {
              return [...prevData, ...fetchCustomersResponse.data?.customers];
            } else {
              return prevData;
            }
          }
        });
        setLastPageNo(currentPageNo);
      }
    }
  }, [
    fetchAssignedCustomersResponse,
    fetchCustomersResponse,
    Object.keys(appliedFilters)?.length && appliedFilters,
    config,
    pageNo,
  ]);

  useEffect(() => {
    if (refreshing) {
      resetPageNo();
      if (isSales) {
        fetchAssignedCustomersData();
      }
    }
  }, [refreshing]);

  useEffect(() => {
    paginate(
      fetchCustomersResponse,
      fetchCustomersResponse?.data?.customers,
      () => {}
    );
  }, [fetchCustomersResponse]);

  const handleEndReached = () => {
    if (!isEmpty(fetchCustomersResponse?.data?.customers)) {
      nextPage();
    }
  };

  useEffect(() => {
    resetPageNo();
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  useEffect(() => {
    if (isSales) {
      fetchAssignedCustomersData();
    } else {
      fetchCustomersData();
    }
  }, [
    Object.keys(appliedFilters)?.length && appliedFilters,
    workspaceId,
    inviteId,
    pageNo,
  ]);

  useEffect(() => {
    getCustomerDivisions();
  }, []);

  useFocusEffect(
    useCallback(() => {
      const backAction = () => {
        goBackHandler();
        return true; // Prevent default back action
      };
      const backHandler = BackHandler.addEventListener(
        'hardwareBackPress',
        backAction
      );
      return () => backHandler.remove(); // Clean up the back handler on component unmount
    }, [goBackHandler])
  );

  const numbersArray = Array.from({ length: 7 }, (_, index) => index + 1);
  return (
    <View
      style={[
        globalStyles.flex1,
        { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
      ]}
    >
      <StatusBar backgroundColor={colors['lightTheme'].homeScreen.header} />
      <TopHeader
        headerText="Customers"
        onGoBack={goBackHandler}
        subHeaderText={`${DATA.length || 0} ${'Customers'}`}
        onSearchClick={onSearchModalPress}
        onFilterClick={!isSales && showFilter}
      />
      <View
        style={[
          globalStyles.flex1,
          globalStyles.mH16,
          globalStyles.borderRd16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.pV8,
            globalStyles.pH12,
            {
              color: colors['lightTheme'].primaryTextBlack,
              backgroundColor: colors['lightTheme'].textSecondaryGRey,
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
            },
          ]}
        >
          {Strings.SELECT_CUSTOMER_TEXT_X.replace(
            'X',
            route.params.navigationScreen || 'ledger'
          )}
        </Text>
        {fetchAssignedCustomersResponse.isLoading ||
        fetchAssignedCustomersResponse.isFetching ||
        (pageNo === 1 && loading) ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ alignItems: 'center' }}
          >
            {numbersArray.map((val) => (
              <ShimmerView
                key={val}
                height={ACTUAL_HEIGHT * 0.1}
                width={ACTUAL_WIDTH * 0.84}
                visible={false}
                shimmerStyle={{ marginVertical: 10, borderRadius: 20 }}
              />
            ))}
          </ScrollView>
        ) : (
          <FlashList
            data={DATA}
            estimatedItemSize={180}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <CustomerCard
                key={index}
                index={index}
                data={item}
                navigationScreen={navigationScreen}
                onOpenCheckInModal={onCheckInModalPress}
              />
            )}
            onEndReachedThreshold={0.1}
            onEndReached={handleEndReached}
            ItemSeparatorComponent={() => (
              <Divider style={[globalStyles.divider, globalStyles.mV16]} />
            )}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => updateRefresh(true)}
              />
            }
            ListEmptyComponent={() => (
              <EmptyStateView
                icon={<SVGS.NoProduct />}
                backGroundColor={colors['lightTheme'].white}
                headerText={Strings.NO_CUSTOMERS_FOUND}
              />
            )}
          />
        )}
      </View>
      <CustomerSearchModal
        ref={searchModalRef}
        onCheckInModalPress={onCheckInModalPress}
        navigationScreen={navigationScreen}
      />
      <RNSmartFilter
        ref={filterModalRef}
        listInputItemOptions={[
          ListInputItemOptions.divisions,
          ListInputItemOptions.customerStatus,
          ListInputItemOptions.onboardingStatus,
        ]}
      />
    </View>
  );
};
