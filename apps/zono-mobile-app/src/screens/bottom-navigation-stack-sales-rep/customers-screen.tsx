import { DrawerActions } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list/src';
import {
  CustomerAssignedDetail,
  getAllAssignedCustomers,
  getSelectedAssignedCustomer,
  getSelectedPrincipalAccount,
  getUserData,
  useAppSelector,
  useLazyGetAllAssignedCustomersQuery,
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
} from '@zonofi/zono-app';
import React from 'react';
import {
  RefreshControl,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CustomersScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'CustomersScreen'>
> = ({ navigation, route }) => {
  const { workspaceId, inviteId } = useAppSelector(getUserData);
  const [refreshing, setRefreshing] = React.useState(false);
  // const [fetch, response] = useLazyGetCustomerRoutesQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const allAssignedCustomers = useAppSelector(getAllAssignedCustomers);
  const [fetch, response] = useLazyGetAllAssignedCustomersQuery();
  const [DATA, setDATA] = React.useState<CustomerAssignedDetail[]>([]);
  const checkinBottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const searchModalRef = React.useRef<BottomSheetModal>(null);

  const selectedAssignedCustomer = useAppSelector(getSelectedAssignedCustomer);

  const onCheckInModalPress = () => {
    checkinBottomSheetModalRef?.current?.present();
  };

  const onSearchModalPress = () => {
    searchModalRef?.current?.present();
  };

  const updateRefresh = (val: boolean) => {
    setRefreshing(val);
  };

  React.useEffect(() => {
    if (response.isSuccess) {
      if (response.data.data) {
        setDATA(response.data.data);
      }
    }
    setRefreshing(false);
  }, [response]);

  React.useEffect(() => {
    fetch({
      workspaceId: workspaceId,
      teamMemberId: inviteId,
    });
  }, [workspaceId, inviteId]);

  React.useEffect(() => {
    if (refreshing) {
      fetch({
        workspaceId: workspaceId,
        teamMemberId: inviteId,
      });
    }
  }, [refreshing]);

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
        subHeaderText={`${DATA.length || 0} Customers Assigned`}
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        onSearchClick={onSearchModalPress}
        // onFilterClick={() => {}}
        showSearch={true}
        // showFilter={true}
      />
      <View
        style={[
          globalStyles.flex1,
          globalStyles.mH16,
          globalStyles.borderRd16,
          // globalStyles.mV16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.pV4,
            globalStyles.pH4,
            // globalStyles.pL16,
            {
              color: colors['lightTheme'].primaryTextBlack,
              backgroundColor: colors['lightTheme'].textSecondaryGRey,
              borderTopLeftRadius: 16,
              borderTopRightRadius: 16,
              // maxWidth: ACTUAL_WIDTH * 0.7,
            },
          ]}
        >
          {Strings.SElECT_CUSTOMER_TEXT}
        </Text>
        {response.isLoading || response.isFetching ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ alignItems: 'center' }}
          >
            {numbersArray.map((val) => (
              <ShimmerView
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
              paddingBottom: route?.params?.bottomInsets,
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
