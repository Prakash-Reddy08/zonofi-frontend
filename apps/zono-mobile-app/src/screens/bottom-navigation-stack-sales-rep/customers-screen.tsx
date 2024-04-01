import React from 'react';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Avatar,
  Strings,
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
            dueDate: '23/07/2024',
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

  // React.useEffect(() => {
  //   console.log(JSON.stringify(response), 'resposnse');
  // }, [response]);

  // customers for all 59
  const data = [
    {
      id: 'c109f87a-6a6e-44f9-b7b7-0d4ab1d80287',
      name: 'AKSHAYA ENTERPRISES',
      profile: null,
      DueAmount: 0,
    },
    {
      id: '14fc03c9-9ced-45c5-aeea-6aa997fdbbbe',
      name: 'ABHAY PHARMA',
      profile: null,
      DueAmount: 0,
    },
    {
      id: 'ef69d940-ff9a-48fb-b306-9c150c1cb838',
      name: 'a57',
      DueAmount: 0,
    },
    {
      id: '93812a46-d1ba-4c99-874e-2cbb0dbfd2ac',
      name: 'AA',
      DueAmount: 0,
    },
    {
      id: '555b806f-1667-43c3-a37e-91ee09517f9a',
      name: 'AKSHAYA ENTERPRISES',
      profile: null,
      DueAmount: 15000,
    },
    {
      id: '5b633925-d5c7-4d08-886b-ae20ef0a61f7',
      name: 'ABHAY PHARMA',
      profile: null,
      DueAmount: 0,
    },
    {
      id: '66070d11-c001-49e3-9582-cdc2ad3070fb',
      name: 'AAA Agencies',
      profile: null,
      DueAmount: 0,
    },
    {
      id: '10c12f3c-3b9f-4421-83ec-593ac64c9692',
      name: 'ABCD agencies',
      profile: null,
      DueAmount: 0,
    },
  ];

  const numbersArray = Array.from({ length: 7 }, (_, index) => index + 1);

  return (
    <SafeAreaView
      style={[
        globalStyles.flex1,
        globalStyles.pH24,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT30]}
      >
        <Text
          style={[
            globalStyles.poppinSemiBold24,
            { color: colors['lightTheme'].textPrimary },
          ]}
        >
          Customers
        </Text>

        <View style={[globalStyles.flexRowAlCenter]}>
          <Icon
            name="search1"
            type="antdesign"
            color="#808285"
            size={23}
            style={[globalStyles.mR16]}
          />
          <Icon name="sliders" type="font-awesome" color="#808285" size={23} />
        </View>
      </View>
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
            paddingTop: 30,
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
  );
};
