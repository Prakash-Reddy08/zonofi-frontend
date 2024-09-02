import React, { useState, useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StatusBar,
  View,
} from 'react-native';
import { DrawerActions, useFocusEffect } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list/src';
import {
  CreateCustomerRequest,
  CustomerAssignedDetail,
  ListInputItemOptions,
  clearAppliedFilter,
  dispatch,
  getAppliedFilters,
  getCfaDivision,
  getUserData,
  updateIsDistributorFlow,
  updateSelectedPrincipal,
  useAppSelector,
  useCreateCustomerMutation,
  useGetLoggedInUserType,
  useLazyGetAllAssignedCustomersQuery,
  useLazyGetCustomerListQuery,
  useLazyGetFilterDivisionsQuery,
  CfaData,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AddCustomerModal,
  AppliedFilters,
  CheckInModal,
  CheckinModalType,
  CustomerCFAsDivisionSelectionModal,
  CustomerCard,
  CustomerSearchModal,
  EmptyStateView,
  InviteUserType,
  RNSmartFilter,
  SVGS,
  SalesCfaAppliedFilter,
  Strings,
  Text,
  TopHeader,
  colors,
  globalStyles,
  usePagination,
} from '@zonofi/zono-app';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { isEmpty } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CustomersScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'CustomersScreen'>
> = ({ navigation, route }) => {
  // State
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [DATA, setDATA] = useState<CustomerAssignedDetail[]>([]);
  const [totalCustomers, setTotalCustomers] = useState<number | null>(null);
  const [lastPageNo, setLastPageNo] = useState<number | undefined>();
  const [loading, setLoading] = useState(false);

  // Refs
  const checkinBottomSheetModalRef = useRef<BottomSheetModal>(null);
  const searchModalRef = useRef<BottomSheetModal>(null);
  const filterModalRef = useRef<BottomSheetModal>(null);
  const addCustomerModalRef = useRef<BottomSheetModal>(null);
  const customerCFAsModalRef = useRef<BottomSheetModal>(null);

  // Selectors and hooks
  const { workspaceId, inviteId } = useAppSelector(getUserData);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const loggedInUserType = useGetLoggedInUserType();
  const isSales = loggedInUserType === InviteUserType.SALES_LOWER;
  const appliedFilters = useAppSelector(getAppliedFilters);
  const cfasDivisionData = useAppSelector(getCfaDivision);

  // API queries
  const [fetchAssignedCustomers, fetchAssignedCustomersResponse] =
    useLazyGetAllAssignedCustomersQuery();
  const [fetchCustomers, fetchCustomersResponse] =
    useLazyGetCustomerListQuery();
  const [divisionFetch] = useLazyGetFilterDivisionsQuery();
  const [createCustomerAPI, createCustomerAPIResponse] =
    useCreateCustomerMutation();

  // Constants
  const pageSize = 20;

  // Handlers
  const onCheckInModalPress = () =>
    checkinBottomSheetModalRef.current?.present();
  const onSearchModalPress = () => searchModalRef.current?.present();
  const showFilter = () => filterModalRef.current?.present();
  const onPlusIconPress = () => addCustomerModalRef.current?.present();
  const updateRefresh = (val: boolean) => setRefreshing(val);
  const onSelectCfaPress = () => {
    addCustomerModalRef.current?.dismiss();
    customerCFAsModalRef.current?.present();
  };
  const onDonePress = () => {
    customerCFAsModalRef.current?.dismiss();
    addCustomerModalRef.current?.present();
  };

  const selectedSalesCfa = React.useMemo(
    () =>
      (appliedFilters?.listInputItem &&
        appliedFilters?.listInputItem[ListInputItemOptions.salesCfa]?.filter(
          (x) => x.selected
        )) ||
      [],
    [appliedFilters?.listInputItem]
  );

  const filerList = React.useMemo(
    () =>
      isSales
        ? [ListInputItemOptions.salesCfa]
        : [
            ListInputItemOptions.divisions,
            ListInputItemOptions.customerStatus,
            ListInputItemOptions.onboardingStatus,
          ],
    [isSales]
  );

  const close = async () => {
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
    if (selectedDivisions && selectedDivisions?.length > 0) {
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
    const cfaIds = ((
      appliedFilters?.listInputItem &&
      appliedFilters?.listInputItem[ListInputItemOptions.cfa]?.filter(
        (x) => x.selected
      )
    )?.map((item) => item.id) || []) as string[];
    fetchAssignedCustomers({
      workspaceId: workspaceId as string,
      teamMemberId: inviteId as string,
      ...(cfaIds?.length
        ? {
            fulfillmentLocationId: cfaIds,
          }
        : {}),
      dispatchFilter: !Boolean(
        appliedFilters?.listInputItem?.[ListInputItemOptions.salesCfa]?.length
      ),
    });
  };

  const getCustomerDivisions = () => {
    divisionFetch({
      workspaceId: workspaceId as string,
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
        setDATA(fetchAssignedCustomersResponse?.data?.data);
        setTotalCustomers(fetchAssignedCustomersResponse?.data?.data.length);
      }
    } else {
      if (
        !config.loading &&
        !config.paginatedLoading &&
        !fetchCustomersResponse.isFetching &&
        fetchCustomersResponse.data?.customers
      ) {
        const currentPageNo = fetchCustomersResponse.originalArgs?.pageNo;
        setTotalCustomers(fetchCustomersResponse.data?.totalCount);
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
        setLoadingMore(false);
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
    if (!isEmpty(fetchCustomersResponse?.data?.customers) && !loadingMore) {
      setLoadingMore(true);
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
      close();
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
    React.useCallback(() => {
      return () => {
        dispatch(clearAppliedFilter());
      };
    }, [])
  );

  useFocusEffect(() => {
    dispatch(updateSelectedPrincipal());
    dispatch(updateIsDistributorFlow(false));
  });

  const showCfasDivision = React.useMemo(() => {
    return cfasDivisionData.some((item) => item.isDefault === true);
  }, []);

  const onRightPress = (newCustomerInfo: any, cfaDivisionData?: CfaData[]) => {
    const validCfaData = cfaDivisionData
      ?.map((cfa) => {
        const divisionCodes = cfa?.divisionData
          ?.filter((division) => division?.id !== 0 && division?.isSelected)
          .map((division) => ({ code: division?.code }));

        if (divisionCodes && divisionCodes.length > 0) {
          return {
            cfaCode: cfa?.fulfillmentLocationCode,
            divisionCodes,
          };
        }
        return null;
      })
      .filter(Boolean);

    const createCustomerRequest = (
      cfa: any[] | undefined
    ): CreateCustomerRequest => ({
      senderWorkspaceId: workspaceId as string,
      phone: newCustomerInfo?.mobile,
      customerDetails: {
        telephone: newCustomerInfo?.mobile,
        email: '',
        CSTNumber: '',
        gstin: '',
        distributorCode: newCustomerInfo?.customerCode,
        name: newCustomerInfo?.contactName,
        companyName: newCustomerInfo?.firmName,
        physicalAddress: {
          address1: '',
          address2: '',
        },
        shippingAddress: {
          shippingAddress1: '',
          shippingAddress2: '',
          city: '',
          state: '',
          countryCode: 'IN',
          pincode: '',
        },
        postalCode: '',
        stateCode: '',
        countryCode: 'IN',
        cityName: '',
        grossCreditLimit: 0,
        creditLimitPeriod: 0,
      },
      cfa: cfa || [],
    });

    const newCustomer = createCustomerRequest(
      showCfasDivision ? [] : validCfaData
    );

    createCustomerAPI({
      workspaceId: workspaceId as string,
      body: newCustomer,
    });
  };

  useEffect(() => {
    if (createCustomerAPIResponse.isSuccess && createCustomerAPIResponse.data) {
      close();
      addCustomerModalRef?.current?.dismiss();
      customerCFAsModalRef.current?.dismiss();
    }
  }, [createCustomerAPIResponse]);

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
        subHeaderText={`${totalCustomers || 0} ${
          isSales ? `Customers Assigned` : 'Customers'
        }`}
        onOpenMenuDrawer={() =>
          navigation?.dispatch(DrawerActions?.toggleDrawer())
        }
        onSearchClick={onSearchModalPress}
        onFilterClick={showFilter}
        onPlusIconPress={
          loggedInUserType === InviteUserType.PRINCIPAL
            ? onPlusIconPress
            : false
        }
      />
      <View style={[globalStyles.flex1, globalStyles.mH16, globalStyles.mT16]}>
        {isSales ? (
          !isEmpty(selectedSalesCfa) && (
            <View style={[globalStyles.mTMinus10]}>
              <SalesCfaAppliedFilter openFilters={showFilter} />
            </View>
          )
        ) : (
          <View style={[globalStyles.mB10, globalStyles.mTMinus10]}>
            <AppliedFilters openFilters={showFilter} />
          </View>
        )}
        {isSales && (
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              globalStyles.pB12,
              {
                color: colors['lightTheme'].textPrimaryGrey,
                borderTopLeftRadius: 16,
                borderTopRightRadius: 16,
              },
            ]}
          >
            {Strings.SElECT_CUSTOMER_TEXT}
          </Text>
        )}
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
                width={ACTUAL_WIDTH * 0.9}
                visible={false}
                shimmerStyle={{ marginVertical: 10, borderRadius: 20 }}
              />
            ))}
          </ScrollView>
        ) : (
          <FlashList
            data={DATA}
            estimatedItemSize={180}
            contentContainerStyle={{
              paddingBottom:
                route?.params?.bottomInsets && route?.params?.bottomInsets + 30,
            }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <CustomerCard
                key={index}
                index={index}
                data={item}
                onOpenCheckInModal={onCheckInModalPress}
                isLast={index === DATA?.length - 1}
              />
            )}
            onEndReachedThreshold={0.1}
            onEndReached={handleEndReached}
            ItemSeparatorComponent={() => (
              <View
                style={[
                  globalStyles.pV16,
                  { backgroundColor: colors['lightTheme'].white },
                ]}
              >
                <Divider style={[globalStyles.divider]} />
              </View>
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
            ListFooterComponent={
              loadingMore && (
                <ActivityIndicator
                  size="large"
                  color={colors['lightTheme'].black}
                />
              )
            }
          />
        )}
      </View>
      <CheckInModal
        type={CheckinModalType.CUTOMER_SCREEN}
        ref={checkinBottomSheetModalRef}
      />
      <CustomerSearchModal
        ref={searchModalRef}
        onCheckInModalPress={onCheckInModalPress}
      />
      <RNSmartFilter ref={filterModalRef} listInputItemOptions={filerList} />
      <AddCustomerModal
        ref={addCustomerModalRef}
        onLeftPress={() => addCustomerModalRef?.current?.dismiss()}
        onBackdropPress={() => addCustomerModalRef?.current?.dismiss()}
        onSelectCfaPress={onSelectCfaPress}
        showCfasDivision={showCfasDivision}
        onRightPress={onRightPress}
      />
      <CustomerCFAsDivisionSelectionModal
        ref={customerCFAsModalRef}
        onBackdropPress={() => {
          addCustomerModalRef?.current?.present();
          customerCFAsModalRef.current?.dismiss();
        }}
        onClose={() => {
          customerCFAsModalRef.current?.dismiss();
          addCustomerModalRef?.current?.present();
        }}
        screen="addCustomer"
        onDonePress={onDonePress}
      />
    </View>
  );
};
