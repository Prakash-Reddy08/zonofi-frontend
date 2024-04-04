import React from 'react';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Avatar,
  Strings,
  TopHeader,
  ZONOAPPROUTES,
  colors,
  fonts,
  globalStyles,
} from '@zonofi/zono-app';
import { FlashList } from '@shopify/flash-list/src';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import {
  dispatch,
  getSelectedPrincipalAccount,
  getUserData,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetAllAssignedCustomersQuery,
  useLazyGetCustomerRoutesQuery,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { DrawerActions } from '@react-navigation/native';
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
      dueDate: string;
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
            address: Object.values(val.physicalAddress).join(','),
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
    <>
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
            }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item, index }) => (
              <TouchableOpacity
                onPress={() => {
                  dispatch(
                    updateSelectedPrincipal({
                      ...selectedPrincipal,
                      customerName: _.startCase(_.camelCase(item.name)),
                      inviteId: item.id,
                      principalWorkspaceId: workspaceId,
                      // spaceName: _.startCase(_.camelCase(item.name)),
                      workspaceId: workspaceId,
                      referenceNumber: 0,
                      profilePic: '',
                      customerCode: '',
                    })
                  );
                  navigation.navigate(
                    ZONOAPPROUTES.SALES_REP_PRINCIPAL_DETIALS_SCREEN
                  );
                }}
                style={[globalStyles.flexRowAlCenterJcSpaceBetn]}
              >
                <View style={[globalStyles.flexRowAlCenter]}>
                  <Avatar
                    profileUrl=""
                    title={item.name}
                    styles={[globalStyles.mR12]}
                  />
                  <View style={[globalStyles.flexColumnAlFlexStart]}>
                    <Text
                      style={[
                        globalStyles.poppinMedium16,
                        { color: colors['lightTheme'].textPrimary },
                      ]}
                    >
                      {_.startCase(_.camelCase(item.name))}
                    </Text>
                    <Text
                      style={[globalStyles.poppinMedium12]}
                    >{`${Strings.RUPEE_X.replace(
                      'X',
                      item.dueAmount.toLocaleString()
                    )}`}</Text>
                  </View>
                </View>
                <Icon type="antdesign" name="right" color="#8896A8" size={20} />
              </TouchableOpacity>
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
    </>
  );
};
