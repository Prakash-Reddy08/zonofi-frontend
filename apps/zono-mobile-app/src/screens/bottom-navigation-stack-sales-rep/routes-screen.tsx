import React from 'react';
import { BottomNavigationSalesRepStackNavProps } from '../../navigation';
import { Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  Avatar,
  Strings,
  ZONOAPPROUTES,
  fonts,
  globalStyles,
} from '@zonofi/zono-app';
import { FlashList } from '@shopify/flash-list/src';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import {
  getUserData,
  useAppSelector,
  useLazyGetCustomerRoutesQuery,
} from '@zonofi/seller-rtk-store';

export const RoutesScreen: React.FC<
  BottomNavigationSalesRepStackNavProps<'RoutesScreen'>
> = ({ navigation }) => {
  // const { workspaceId } = useAppSelector(getUserData);
  // const [fetch, response] = useLazyGetCustomerRoutesQuery();

  // React.useEffect(() => {
  //   fetch({
  //     workspaceId: workspaceId,
  //     hierarchy: 'route',
  //   });
  // }, [workspaceId]);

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

  return (
    <SafeAreaView style={[globalStyles.flex1, globalStyles.pH24]}>
      <View
        style={[globalStyles.flexRowAlCenterJcSpaceBetn, globalStyles.mT30]}
      >
        <Text style={[globalStyles.poppinSemiBold24]}>Routes</Text>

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
      <FlashList
        data={data}
        estimatedItemSize={180}
        contentContainerStyle={{ paddingTop: 30 }}
        showsVerticalScrollIndicator={false}
        renderItem={({ item, index }) => (
          <TouchableOpacity
            onPress={() => {
              navigation.navigate(
                ZONOAPPROUTES.SALES_REP_PRINCIPAL_DETIALS_SCREEN
              );
            }}
            style={[globalStyles.flexRowAlCenterJcSpaceBetn]}
          >
            <View style={[globalStyles.flexRowAlCenter]}>
              <Avatar title={item.name} styles={[globalStyles.mR12]} />
              <View style={[globalStyles.flexColumnAlFlexStart]}>
                <Text style={[globalStyles.poppinMedium16]}>{item.name}</Text>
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
    </SafeAreaView>
  );
};
