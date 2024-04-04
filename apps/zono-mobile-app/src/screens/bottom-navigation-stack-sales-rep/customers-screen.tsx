import { DrawerActions } from '@react-navigation/native';
import { FlashList } from '@shopify/flash-list/src';
import {
  getSelectedPrincipalAccount,
  getUserData,
  useAppSelector,
  useLazyGetAllAssignedCustomersQuery,
} from '@zonofi/seller-rtk-store';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  CustomerCard,
  TopHeader,
  colors,
  globalStyles,
} from '@zonofi/zono-app';
import React from 'react';
import { ScrollView, StatusBar, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';
import { SafeAreaView } from 'react-native-safe-area-context';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CustomersScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'CustomersScreen'>
> = ({ navigation, route }) => {
  const { workspaceId, inviteId } = useAppSelector(getUserData);
  // const [fetch, response] = useLazyGetCustomerRoutesQuery();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetch, response] = useLazyGetAllAssignedCustomersQuery();
  const [DATA, setDATA] = React.useState<
    {
      name: string;
      id: string;
      inviteId: string;
      dueAmount: number;
      dueDate: string | null;
      address: string;
    }[]
  >([]);

  React.useEffect(() => {
    if (response.isSuccess) {
      if (response.data.data) {
        const list = response.data.data.map((val) => {
          return {
            name: val.name,
            id: val.id,
            inviteId: val.id,
            dueAmount: val.DueAmount,
            dueDate: val.DueDate,
            address: Object.values(val.physicalAddress).join(', '),
          };
        });

        setDATA(list);
      }
    }
  }, [response]);

  React.useEffect(() => {
    fetch({
      workspaceId: workspaceId,
      inviteId: inviteId,
    });
  }, [workspaceId, inviteId]);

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
        subHeaderText={`${response.data?.data?.length || 0} Customers Assigned`}
        onOpenMenuDrawer={() => {
          navigation?.dispatch(DrawerActions?.toggleDrawer());
        }}
        onSearchClick={() => {}}
        onFilterClick={() => {}}
        showSearch={true}
        showFilter={true}
      />
      <SafeAreaView
        style={[
          globalStyles.flex1,
          globalStyles.pH24,
          globalStyles.mH16,
          globalStyles.borderRd16,
          globalStyles.mV16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        {response.isLoading || response.isFetching ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ alignItems: 'center' }}
          >
            {numbersArray.map((val) => (
              <ShimmerView
                height={ACTUAL_HEIGHT * 0.1}
                width={ACTUAL_WIDTH * 0.95}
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
              // paddingTop: 30,
              paddingBottom: route?.params?.bottomInsets,
              paddingTop: 16,
            }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <CustomerCard key={index} {...item} />
            )}
            ItemSeparatorComponent={() => (
              <Divider style={[globalStyles.divider, globalStyles.mV16]} />
            )}
            // ListEmptyComponent={() => (
            //   <EmptyStateView
            //     icon={<SVGS.NoProduct />}
            //     headerText={Strings.NO_RETURN_DETAILS}
            //   />
            // )}
          />
        )}
      </SafeAreaView>
    </View>
  );
};
