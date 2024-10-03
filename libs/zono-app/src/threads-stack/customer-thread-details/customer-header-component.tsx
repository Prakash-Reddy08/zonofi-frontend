import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, Linking, ScrollView } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  useGetCustomerPaymentsMutation,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { Avatar, Divider, Text } from '../../common';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  ZONOAPPROUTES,
} from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { formatAddress, formatToIndianCurrency } from '../../helpers';
import { CartCountButton } from '../../cart-stack';
import { useChannelDetails } from '../useChannelDetails';
import moment from 'moment';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

export const CustomerHeaderComponent: React.FC = () => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { channel, workSpaceId, selectedPrincipalAccount } =
    useChannelDetails();

  const {
    sellerWorkspaceId: sId,
    customerId,
    customerName,
    customerInfo,
  } = channel || {};

  const [fetchLastOrdersValue, fetchLastOrdersValueResponse] =
    useListOrdersMutation();
  const [fetchSubmittedOrders, fetchSubmittedOrdersResponse] =
    useListOrdersMutation();
  const [fetchPaymentsVlaue, fetchPaymentsVlaueResponse] =
    useGetCustomerPaymentsMutation();

  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });

  const defaultDateRange = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };

  const address = JSON.parse(customerInfo?.physicalAddress || '{}');

  const FetchLastOrdersValueApi = async () => {
    await fetchLastOrdersValue({
      params: {
        workspaceId:
          selectedPrincipalAccount?.principalWorkspaceId || sId || workSpaceId,
      },
      body: {
        workspaceId:
          selectedPrincipalAccount?.principalWorkspaceId || sId || workSpaceId,
        customerId: customerId,
        pageNo: 1,
        pageSize: 1,
        skip: 1,
        sortBy: 'orderDate',
        sortDirection: 'DESC',
        includeSummary: true,
        includeInvoice: true,
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
        includeStatus: true,
        startDate: moment(dateRange?.startDate?.toString())
          .startOf('day')
          .format(),
        endDate: moment(dateRange?.endDate?.toString()).endOf('day').format(),
      },
    });
  };

  const FetchSubmittedOrdersApi = async () => {
    await fetchSubmittedOrders({
      params: {
        workspaceId:
          selectedPrincipalAccount?.principalWorkspaceId || sId || workSpaceId,
      },
      body: {
        workspaceId:
          selectedPrincipalAccount?.principalWorkspaceId || sId || workSpaceId,
        customerId: customerId,
        pageNo: 1,
        pageSize: 20,
        skip: 1,
        sortBy: 'orderDate',
        sortDirection: 'DESC',
        includeSummary: true,
        includeInvoice: true,
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
        includeStatus: true,
        startDate: moment(dateRange?.startDate?.toString())
          .startOf('day')
          .format(),
        endDate: moment(dateRange?.endDate?.toString()).endOf('day').format(),
        filterModel: {
          status: ['SubmittedByCustomer'],
        },
      },
    });
  };

  const FetchPaymentsValueApi = async () => {
    await fetchPaymentsVlaue({
      startDate: `${moment(defaultDateRange?.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      endDate: `${moment(defaultDateRange?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      pageNo: 1,
      pageSize: 1,
      sellerWorkspaceId:
        selectedPrincipalAccount?.principalWorkspaceId || sId || workSpaceId,
      status: 'CNF',
      includeSettlement: true,
    });
  };

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      await Promise.all([
        FetchLastOrdersValueApi(),
        FetchSubmittedOrdersApi(),
        FetchPaymentsValueApi(),
      ]);
      setLoading(false);
    };

    fetchAllData();
  }, []);

  const lastOrderValue = String(
    parseInt(fetchLastOrdersValueResponse?.data?.order[0]?.total ?? '0', 10)
  );

  const submittedOrders = fetchSubmittedOrdersResponse?.data?.totalRecords ?? 0;

  const paymentDone =
    fetchPaymentsVlaueResponse?.data?.payments[0]?.amountPaid ?? 0;

  const onBackPress = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const onCartPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  };

  const onCallPress = () => {
    Linking.openURL(`tel:${`+91 ${customerInfo?.phone?.slice(3)}` || ''}`);
  };

  const customerInfoArray = [
    {
      icon: <SVGS.IconRupee />,
      text: `Last order value ${Strings.RUPEE_SIGN}${formatToIndianCurrency(
        lastOrderValue
      )}`,
    },
    {
      icon: <SVGS.IconProduct />,
      text: `${submittedOrders} Submitted orders`,
    },
    {
      icon: <SVGS.IconCash />,
      text: `Payment received ${Strings.RUPEE_SIGN}${paymentDone}`,
    },
  ];

  return (
    <View>
      {/* Header */}
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pL10,
          globalStyles.pR16,
          globalStyles.pV16,
          {
            marginTop: insets.top,
            backgroundColor: colors['lightTheme'].grayishblue,
          },
        ]}
      >
        <TouchableOpacity activeOpacity={0.7} onPress={onBackPress}>
          <SVGS.BackIcon />
        </TouchableOpacity>

        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            globalStyles.pL24,
            { color: colors['lightTheme'].richBlack },
          ]}
        >
          {Strings.CUSTOMER_PROFILE}
        </Text>

        <View style={[globalStyles.flexRowAlCenter]}>
          <CartCountButton onCartPress={onCartPress} />
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onCallPress}
            style={[
              globalStyles.WH32,
              globalStyles.borderRd100,
              globalStyles.alCentJcCenter,
              globalStyles.mL10,
              { backgroundColor: '#B3B9C4' },
            ]}
          >
            <SVGS.PhoneBlack />
          </TouchableOpacity>
        </View>
      </View>

      {/* Customer Info */}
      <View
        style={[
          globalStyles.pH16,
          globalStyles.pB16,
          globalStyles.borderRdBottom16,
          { backgroundColor: colors['lightTheme'].grayishblue },
        ]}
      >
        <View
          style={[
            globalStyles.p16,
            globalStyles.borderRd20,
            { backgroundColor: colors['lightTheme'].white, elevation: 3 },
          ]}
        >
          <View
            style={[globalStyles.mB16, globalStyles.flexRowAlCenterJcSpaceBetn]}
          >
            <View style={{ maxWidth: ACTUAL_WIDTH * 0.7 }}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold20,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {customerName}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesRegular14,
                  globalStyles.mT6,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {`+91 ${customerInfo?.phone?.slice(3) ?? ''}`}{' '}
                {address?.address1 || address?.address2
                  ? `${Strings.DOT_SEPERATOR_M} ${formatAddress(address)}`
                  : ''}
              </Text>
            </View>

            <Avatar
              size={40}
              title={customerName}
              styles={{ marginHorizontal: 0 }}
            />
          </View>
          <Divider
            style={{ backgroundColor: colors['lightTheme'].paleIvory }}
          />

          {/* Bottom info */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[
              globalStyles.flexRowAlCenter,
              globalStyles.mT12,
            ]}
          >
            {customerInfoArray.map((info, index) => {
              if (loading) {
                return (
                  <ShimmerView
                    height={ACTUAL_HEIGHT * 0.03}
                    width={ACTUAL_WIDTH * 0.3}
                    visible={false}
                    shimmerStyle={[globalStyles.mR6, globalStyles.borderRd12]}
                  />
                );
              } else {
                return (
                  <React.Fragment key={index}>
                    {info.icon}
                    <Text
                      style={[
                        globalStyles.ttHovesRegular12,
                        globalStyles.mL4,
                        { color: colors['lightTheme'].black },
                      ]}
                    >
                      {info.text}
                    </Text>
                    {index < customerInfoArray.length - 1 && (
                      <Text style={[globalStyles.mH6]}>
                        {Strings.DOT_SEPERATOR_M}
                      </Text>
                    )}
                  </React.Fragment>
                );
              }
            })}
          </ScrollView>
        </View>
      </View>
    </View>
  );
};
