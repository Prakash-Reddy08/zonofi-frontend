import { DrawerActions } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list/src';
import {
  getUserData,
  useAppSelector,
  useGetLoggedInUserType,
  useLazyGetAllAssignedCustomersQuery,
  useLazyGetCustomerListQuery,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  CheckInModal,
  CheckinModalType,
  CustomerCard,
  CustomerSearchModal,
  EmptyStateView,
  SVGS,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  usePagination,
} from '@zonofi/zono-app';
import React, { useState, useEffect } from 'react';
import {
  RefreshControl,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { isEmpty } from 'lodash';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CustomersScreen = ({ navigation, route }) => {
  const { workspaceId, inviteId } = useAppSelector(getUserData);
  const [refreshing, setRefreshing] = useState(false);
  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const [fetchAssignedCustomers, fetchAssignedCustomersResponse] =
    useLazyGetAllAssignedCustomersQuery();
  const [fetchCustomers, fetchCustomersResponse] =
    useLazyGetCustomerListQuery();
  const [DATA, setDATA] = useState([]);
  const loggedInUserType = useGetLoggedInUserType();
  const isSales = loggedInUserType === 'sales';
  const isPrincipal = loggedInUserType === 'principal';
  const pageSize = 20;

  const checkinBottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const searchModalRef = React.useRef<BottomSheetModal>(null);
  const onCheckInModalPress = () =>
    checkinBottomSheetModalRef?.current?.present();
  const onSearchModalPress = () => searchModalRef?.current?.present();
  const updateRefresh = (val: boolean) => setRefreshing(val);
  const [lastPageNo, setLastPageNo] = useState(null);

  const fetchCustomersData = () => {
    fetchCustomers({
      workspaceId: workspaceId,
      includeCustomerGroupAssignments: 1,
      includeWorkspaceMembers: 1,
      includeTeamCustomersMapping: true,
      pageNo: pageNo,
      pageSize: pageSize,
    });
  };

  const fetchAssignedCustomersData = () => {
    fetchAssignedCustomers({
      workspaceId: workspaceId,
      teamMemberId: inviteId,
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
    } else if (
      !config.loading &&
      !config.paginatedLoading &&
      !fetchCustomersResponse.isFetching &&
      fetchCustomersResponse.data?.customers
    ) {
      const currentPageNo = fetchCustomersResponse.originalArgs?.pageNo;

      setDATA((prevData) => {
        if (currentPageNo === 1) {
          return fetchCustomersResponse.data.customers;
        } else {
          if (currentPageNo !== lastPageNo) {
            return [...prevData, ...fetchCustomersResponse.data.customers];
          } else {
            return prevData;
          }
        }
      });
      setLastPageNo(currentPageNo);
    }
  }, [fetchAssignedCustomersResponse, fetchCustomersResponse, config, pageNo]);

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
    if (isSales) {
      fetchAssignedCustomersData();
    } else if (isPrincipal) {
      fetchCustomersData();
    }
  }, [workspaceId, inviteId, pageNo]);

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
        subHeaderText={`${DATA.length || 0} ${
          isSales ? `Customers Assigned` : 'Customers'
        }`}
        onOpenMenuDrawer={() =>
          navigation?.dispatch(DrawerActions?.toggleDrawer())
        }
        onSearchClick={onSearchModalPress}
        showSearch={true}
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
            globalStyles.pH16,
            {
              color: colors['lightTheme'].primaryTextBlack,
              backgroundColor: colors['lightTheme'].textSecondaryGRey,
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
            },
          ]}
        >
          {Strings.SElECT_CUSTOMER_TEXT}
        </Text>
        {fetchAssignedCustomersResponse.isLoading ||
        fetchAssignedCustomersResponse.isFetching ? (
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
            contentContainerStyle={{
              paddingBottom: route?.params?.bottomInsets + 30,
            }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <CustomerCard
                key={index}
                index={index}
                data={item}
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
      <CheckInModal
        type={CheckinModalType.CUTOMER_SCREEN}
        ref={checkinBottomSheetModalRef}
      />
      <CustomerSearchModal
        ref={searchModalRef}
        onCheckInModalPress={onCheckInModalPress}
      />
    </View>
  );
};
