import {
  SortDirection,
  getAllAssignedCustomers,
  getWorkspaceId,
  store,
  useAppSelector,
  useGetCustomersByOrderValueMutation,
  useGetLoggedInUserType,
  useTopCustomersByOrderValueMutation,
} from '@zonofi/seller-rtk-store';
import { camelCase, isEmpty, startCase } from 'lodash';
import moment from 'moment';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { getCalculatedAmount } from '@zonofi/common';
import { colors, globalStyles } from '../styles';
import { SalesChartHeader } from './sales-chart-header';
import { DateRangeInString, InviteUserType } from '../types';
import { Text } from '../common';
import { Strings } from '../locales';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface Props {
  chartType: 'top' | 'bottom';
  dateRange: DateRangeInString;
  isRefetch: boolean;
}

const tableChips = [
  { backGroundColor: '#08150F', textColor: colors['lightTheme'].white },
  { backGroundColor: '#1D3D2B', textColor: colors['lightTheme'].white },
  { backGroundColor: '#32664A', textColor: colors['lightTheme'].white },
  { backGroundColor: '#489067', textColor: colors['lightTheme'].white },
  { backGroundColor: '#5DB884', textColor: colors['lightTheme'].white },
  { backGroundColor: '#71D29D', textColor: colors['lightTheme'].white },
  { backGroundColor: '#8BDBB2', textColor: colors['lightTheme'].black },
  { backGroundColor: '#A9E6C8', textColor: colors['lightTheme'].black },
  { backGroundColor: '#CBF0DE', textColor: colors['lightTheme'].black },
  { backGroundColor: '#ECFAF4', textColor: colors['lightTheme'].black },
];

const tableBottomChips = [
  { backGroundColor: '#180601', textColor: colors['lightTheme'].white },
  { backGroundColor: '#491104', textColor: colors['lightTheme'].white },
  { backGroundColor: '#791D06', textColor: colors['lightTheme'].white },
  { backGroundColor: '#AA2908', textColor: colors['lightTheme'].white },
  { backGroundColor: '#DB340B', textColor: colors['lightTheme'].white },
  { backGroundColor: '#F77555', textColor: colors['lightTheme'].white },
  { backGroundColor: '#F99D86', textColor: colors['lightTheme'].black },
  { backGroundColor: '#FBC4B6', textColor: colors['lightTheme'].black },
  { backGroundColor: '#FEEBE7', textColor: colors['lightTheme'].black },
  { backGroundColor: '#FFFFFF', textColor: colors['lightTheme'].black },
];

export const CustomersByOrderValueCard: React.FC<Props> = ({
  chartType,
  dateRange,
  isRefetch,
}) => {
  const [customerByOrderValue, customerByOrderValueRes] =
    useGetCustomersByOrderValueMutation();
  const [sellerCustomerByOrderValue, sellercustomerByOrderValueRes] =
    useTopCustomersByOrderValueMutation();
  const loggedInUser = useGetLoggedInUserType();
  const [isViewAll, setIsViewAll] = React.useState(false);
  const workspaceId = getWorkspaceId(store.getState());
  const allAssignedCustomers = useAppSelector(getAllAssignedCustomers);
  const allAssignedCustomersIds = React.useMemo(
    () => allAssignedCustomers.map((customer) => customer.id),
    [allAssignedCustomers]
  );

  const handleViewAll = () => {
    setIsViewAll((prev) => !prev);
  };

  const customerData = React.useMemo(() => {
    if (loggedInUser === InviteUserType.SALES_LOWER) {
      return {
        isLoading: customerByOrderValueRes?.isLoading,
        isError: customerByOrderValueRes?.isError,
        isSuccess: customerByOrderValueRes?.isSuccess,
        data:
          customerByOrderValueRes?.data?.map((item) => ({
            customerName: item.customerName,
            orderPlacedCount: item.ordersPlaced,
            purchasedValue: item.purchasedValue,
          })) || [],
      };
    } else {
      return {
        isLoading: sellercustomerByOrderValueRes?.isLoading,
        isError: sellercustomerByOrderValueRes?.isError,
        isSuccess: sellercustomerByOrderValueRes?.isSuccess,
        data:
          sellercustomerByOrderValueRes?.data?.data?.map?.((item) => ({
            customerName: item.companyName,
            orderPlacedCount: item?.totalOrders || '0',
            purchasedValue: item.totalValue,
          })) || [],
      };
    }
  }, [customerByOrderValueRes, sellercustomerByOrderValueRes]);
  const isShowViewAllText =
    customerData.isSuccess && customerData.data?.length > 5;
  const fetchData = () => {
    const commonPayload = {
      sellerWorkspaceId: workspaceId,
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      sortDirection:
        chartType === 'top'
          ? SortDirection.DESCENDING
          : SortDirection.ASCENDING,
    };
    if (loggedInUser === InviteUserType.SALES_LOWER) {
      customerByOrderValue({
        ...commonPayload,
        sortBy: 'purchaseValue',
        inviteIds: allAssignedCustomersIds,
        limit: 10,
      });
    } else {
      sellerCustomerByOrderValue({
        ...commonPayload,
        pageNo: 1,
        pageSize: 10,
      });
    }
  };

  React.useEffect(() => {
    fetchData();
  }, [dateRange, allAssignedCustomersIds]);

  React.useEffect(() => {
    if (isRefetch) {
      fetchData();
    }
  }, [isRefetch]);

  const getTreeChart = () => {
    const MAX_CUSTOMERS = 10;
    const MAX_COLUMNS = 5;
    const customerDataa = customerData.data ?? [];
    const treeData = [];
    let customerIndex = 0;

    for (let column = 1; column < MAX_COLUMNS; column++) {
      const cardData = [];
      const tempIndex = column + customerIndex;
      for (
        ;
        customerIndex < Math.min(tempIndex, MAX_CUSTOMERS);
        customerIndex++
      ) {
        if (customerIndex < customerDataa.length) {
          cardData.push(customerDataa[customerIndex]);
        } else {
          cardData.push({
            customerName: '',
            orderPlacedCount: '',
            purchasedValue: '-1',
          });
        }
      }
      treeData.push(cardData);
    }

    const parentHeight = ACTUAL_HEIGHT * 0.12;

    return (
      <View>
        {customerData.isLoading || customerData.isError ? (
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.1}
            width={ACTUAL_WIDTH * 0.84}
            visible={false}
            shimmerStyle={{ marginVertical: 10, borderRadius: 12 }}
          />
        ) : (
          <View
            style={[
              globalStyles.flexRow,
              globalStyles.gap2,
              { minHeight: parentHeight },
            ]}
          >
            {treeData.map((item, treeIndex) => (
              <View style={[globalStyles.flex1, globalStyles.gap2]}>
                {item.map((data: { purchasedValue: string }, index: number) => (
                  <View
                    style={[
                      globalStyles.pH12,
                      globalStyles.pV2,
                      globalStyles.borderRd4,
                      globalStyles.alignItemsCenter,
                      globalStyles.flexColAlCenterJcCenter,
                      globalStyles.flex1,
                      {
                        backgroundColor:
                          data?.purchasedValue === '-1'
                            ? colors['lightTheme'].grey25Opacity
                            : tableChips[treeIndex + index].backGroundColor,
                        maxHeight: parentHeight / (treeIndex + 1),
                      },
                    ]}
                  >
                    <Text
                      style={[
                        globalStyles.ttHovesMedium12,
                        {
                          color:
                            chartType === 'top'
                              ? tableChips[index].textColor
                              : tableBottomChips[index].textColor,
                        },
                      ]}
                    >
                      {Number(data?.purchasedValue) >= 0 &&
                        getCalculatedAmount(
                          String(Number(data?.purchasedValue) / 100)
                        )}
                    </Text>
                  </View>
                ))}
              </View>
            ))}
          </View>
        )}
      </View>
    );
  };

  return (
    <View
      style={[
        globalStyles.pT20,
        globalStyles.pH20,
        !isShowViewAllText && globalStyles.pB20,
        globalStyles.borderRd16,
        globalStyles.mH16,
        chartType === 'bottom' && globalStyles.mB30,
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <View style={[globalStyles.pB10]}>
        <SalesChartHeader
          headerText={
            chartType === 'top'
              ? Strings.TOP_10_CUSTOMERS_BY_ORDER
              : Strings.BOTTOM_10_CUSTOMERS_BY_ORDER
          }
          dateRange={dateRange}
        />
      </View>
      {chartType === 'top' &&
        customerData.isSuccess &&
        customerData.data?.length > 0 &&
        getTreeChart()}
      <View>
        <View
          style={[chartType === 'top' ? globalStyles.mT30 : globalStyles.mT10]}
        >
          <View style={globalStyles.flexRowAlCenterJcSpaceBetn}>
            <Text
              style={[
                styles.customer,
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {Strings.CUSTOMER}
            </Text>
            <Text
              style={[
                styles.orders,
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {Strings.ORDERS}
            </Text>
            <Text
              style={[
                styles.purchase,
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {Strings.PURCHASE}
            </Text>
          </View>
          <Divider
            style={[
              globalStyles.mT4,
              { backgroundColor: colors['lightTheme'].grey25Opacity },
            ]}
          />
        </View>
        {customerData.isLoading ? (
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.2}
            width={ACTUAL_WIDTH * 0.84}
            visible={false}
            shimmerStyle={{ marginVertical: 10, borderRadius: 12 }}
          />
        ) : isEmpty(customerData.data) ? (
          <View
            style={[globalStyles.flexColAlCenterJcCenter, globalStyles.pV24]}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              {Strings.NO_DATA_FOUND}
            </Text>
          </View>
        ) : (
          customerData.data
            .slice(
              0,
              isViewAll
                ? customerData.data?.length
                : customerData.data?.length > 5
                ? 5
                : customerData.data?.length
            )
            .map((data, index) => (
              <View key={index}>
                <View
                  style={[
                    globalStyles.flexRowAlCenterJcSpaceBetn,
                    globalStyles.pV8,
                    globalStyles.gap4,
                  ]}
                >
                  <Text
                    style={[
                      styles.customer,
                      globalStyles.ttHovesDemiBold12,
                      globalStyles.lineHeight20,
                      { color: colors['lightTheme'].primaryTextBlack },
                    ]}
                  >
                    {startCase(camelCase(data?.customerName))}
                  </Text>
                  <Text
                    style={[
                      styles.orders,
                      globalStyles.ttHovesMedium12,
                      {
                        color: colors['lightTheme'].textPrimaryGrey,
                      },
                    ]}
                  >
                    {data?.orderPlacedCount}
                  </Text>
                  <View style={[styles.purchase]}>
                    <View
                      style={[
                        globalStyles.pV2,
                        globalStyles.borderRd4,
                        globalStyles.alignItemsCenter,
                        {
                          backgroundColor:
                            chartType === 'top'
                              ? tableChips[index].backGroundColor
                              : tableBottomChips[index].backGroundColor,
                        },
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.ttHovesMedium12,
                          {
                            color:
                              chartType === 'top'
                                ? tableChips[index].textColor
                                : tableBottomChips[index].textColor,
                          },
                        ]}
                      >
                        {`${
                          Number(data?.purchasedValue) < 0 ? '-' : ''
                        }${getCalculatedAmount(
                          String(Math.abs(Number(data?.purchasedValue)) / 100)
                        )}`}
                      </Text>
                    </View>
                  </View>
                </View>
                <Divider
                  style={[
                    { backgroundColor: colors['lightTheme'].grey25Opacity },
                  ]}
                />
              </View>
            ))
        )}
      </View>
      {isShowViewAllText && (
        <TouchableOpacity
          style={[
            globalStyles.pV2,
            globalStyles.bottomBorderR16,
            globalStyles.flexRowAlCenterJcCenter,
            globalStyles.mT12,
            globalStyles.pB20,
          ]}
          onPress={handleViewAll}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].primary },
            ]}
          >
            {isViewAll ? Strings.VIEW_LESS : Strings.VIEW_ALL}
          </Text>
          <Icon
            type="entypo"
            name={`chevron-${isViewAll ? 'up' : 'down'}`}
            size={18}
            color={colors['lightTheme'].primary}
            style={[isViewAll && globalStyles.mT4]}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  customer: {
    flex: 0.7,
  },
  orders: {
    flex: 0.33,
  },
  purchase: {
    flex: 0.33,
  },
});
