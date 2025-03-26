import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useFocusEffect } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list/src';
import {
  CustomerData,
  ListFilterKeys,
  MobileSiftScreen,
  dispatch,
  getMobileAppliedFilterByScreen,
  getUserData,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetCustomerListQuery,
  useLazyGetFilterDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  CustomerCard,
  CustomerSearchModal,
  EmptyStateView,
  QuickLinksStackNavProps,
  SVGS,
  ScreenWrapper,
  SmartFilter,
  SmartFilterRef,
  Strings,
  Text,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  getSelectedFilterIds,
  globalStyles,
  usePagination,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';
import React, { useCallback, useEffect, useState } from 'react';
import {
  BackHandler,
  RefreshControl,
  ScrollView,
  StatusBar,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CustomerSelectionScreen: React.FC<
  QuickLinksStackNavProps<'CustomerSelectionScreen'>
> = ({ navigation, route }) => {
  const { workspaceId, inviteId } = useAppSelector(getUserData);
  const [refreshing, setRefreshing] = useState(false);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();
  const [fetchCustomers, fetchCustomersResponse] =
    useLazyGetCustomerListQuery();
  const [divisionFetch] = useLazyGetFilterDivisionsQuery();

  const [DATA, setDATA] = useState<CustomerData[]>([]);

  const pageSize = 20;
  const navigationScreen = ZONOAPPROUTES.LEDGER_SCREEN;
  const searchModalRef = React.useRef<BottomSheetModal>(null);
  const filterModalRef = React.useRef<SmartFilterRef>(null);

  const onSearchModalPress = () => searchModalRef?.current?.present();
  const showFilter = () => filterModalRef.current?.openFilterModal();
  const updateRefresh = (val: boolean) => setRefreshing(val);
  const [lastPageNo, setLastPageNo] = useState(null);

  const [loading, setLoading] = useState(false);
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CUSTOMERS)
  );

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
    const selectedDivisions = getSelectedFilterIds(
      appliedFilters,
      ListFilterKeys.Divisions
    );

    const customerStatus = getSelectedFilterIds(
      appliedFilters,
      ListFilterKeys.CustomerStatus
    );

    const onboardingStatus = getSelectedFilterIds(
      appliedFilters,
      ListFilterKeys.OnboardingStatus
    );

    let payload: any = {
      workspaceId: workspaceId,
      pageNo: pageNo,
      pageSize: pageSize,
    };

    if (customerStatus.filter((id) => id !== '').length) {
      payload = { ...payload, isActive: Number(customerStatus[0]) };
    }
    if (selectedDivisions.length > 0) {
      payload = {
        ...payload,
        divisionIds: selectedDivisions,
      };
    }
    if (onboardingStatus.length) {
      payload = { ...payload, onboardingStatus: onboardingStatus[0] };
    }

    await fetchCustomers(payload);
    setLoading(false);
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
  }, [fetchCustomersResponse, appliedFilters, config, pageNo]);

  useEffect(() => {
    if (refreshing) {
      resetPageNo();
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
  }, [appliedFilters]);

  useEffect(() => {
    fetchCustomersData();
  }, [appliedFilters, workspaceId, inviteId, pageNo]);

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
    <ScreenWrapper
      containerStyle={[
        { backgroundColor: colors['lightTheme'].homeScreen.backgroundColor },
      ]}
    >
      <StatusBar backgroundColor={colors['lightTheme'].homeScreen.header} />
      <TopHeader
        headerText="Customers"
        onGoBack={goBackHandler}
        subHeaderText={`${
          fetchCustomersResponse.data?.totalCount || 0
        } ${'Customers'}`}
        onSearchClick={onSearchModalPress}
        onFilterClick={showFilter}
        filterScreen={MobileSiftScreen.CUSTOMERS}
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
        {pageNo === 1 && loading ? (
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
        navigationScreen={navigationScreen}
      />
      <SmartFilter
        ref={filterModalRef}
        screen={MobileSiftScreen.CUSTOMERS}
        listFilterFields={[
          ListFilterKeys.CustomerStatus,
          ListFilterKeys.OnboardingStatus,
        ]}
      />
    </ScreenWrapper>
  );
};
