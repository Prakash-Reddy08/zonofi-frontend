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
> = ({ navigation }) => {
  const { workspaceId, inviteId } = useAppSelector(getUserData);
  // const [fetch, response] = useLazyGetCustomerRoutesQuery();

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

  const data = [
    {
      name: 'Apple Pharmaceuticals',
      dueAmount: 15500,
      dueDate: '23/07/2024',
    },
    {
      name: 'Bhavani Medicals',
      dueAmount: 15500,
      dueDate: '23/08/2024',
    },
    {
      name: 'Daxia Healthcare Pvt Ltd',
      dueAmount: 10500,
      dueDate: '25/07/2024',
    },
    {
      name: 'Ganraj Medico',
      dueAmount: 12500,
      dueDate: '13/07/2024',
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
          contentContainerStyle={{ paddingTop: 30 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              onPress={() => {
                dispatch(
                  updateSelectedPrincipal({
                    customerName: _.startCase(_.camelCase(item.name)),
                    id: item.id,
                    inviteId: item.inviteId,
                    principalWorkspaceId: workspaceId,
                    spaceName: _.startCase(_.camelCase(item.name)),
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
                    {item.name}
                  </Text>
                  <Text
                    style={[globalStyles.poppinMedium12]}
                  >{`${Strings.RUPEE_X.replace(
                    'X',
                    item.dueAmount.toLocaleString()
                  )} by ${moment(item.dueDate).format('DD MMM')}`}</Text>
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
