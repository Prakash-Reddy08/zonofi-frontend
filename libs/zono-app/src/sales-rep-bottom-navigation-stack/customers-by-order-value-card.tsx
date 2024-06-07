import {
  SortDirection,
  getAllAssignedCustomers,
  getUserData,
  getWorkspaceId,
  store,
  useAppSelector,
  useGetCustomersByOrderValueMutation,
} from '@zonofi/seller-rtk-store';
import { camelCase, startCase } from 'lodash';
import moment from 'moment';
import React from 'react';
import { Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native-gesture-handler';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { getCalculatedAmount } from '@zonofi/common';
import { colors, globalStyles } from '../styles';
import { SalesChartHeader } from './sales-chart-header';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface Props {
  chartType: 'top' | 'bottom';
}

const topCustomersData = [
  {
    name: 'Vijay Sharan',
    purchaseValue: getCalculatedAmount('656000'),
    orders: 1057,
    color: '#08150F',
  },
  {
    name: 'Abhay Khanna',
    purchaseValue: getCalculatedAmount('594000'),
    orders: 1057,
    color: '#1D3D2B',
  },
  {
    name: 'Bablu Mehta',
    purchaseValue: getCalculatedAmount('576000'),
    orders: 1057,
    color: '#32664A',
  },
  {
    name: 'Dinesh Goyal',
    purchaseValue: getCalculatedAmount('238000'),
    orders: 1057,
    color: '#489067',
  },
  {
    name: 'Vijay Sharan',
    purchaseValue: getCalculatedAmount('656000'),
    orders: 1057,
    color: '#5DB884',
  },
  {
    name: 'Abhay Khanna',
    purchaseValue: getCalculatedAmount('594000'),
    orders: 1057,
    color: '#71D29D',
  },
  {
    name: 'Bablu Mehta',
    purchaseValue: getCalculatedAmount('576000'),
    orders: 1057,
    color: '#8BDBB2',
  },
  {
    name: 'Dinesh Goyal',
    purchaseValue: getCalculatedAmount('238000'),
    orders: 1057,
    color: '#A9E6C8',
  },
  {
    name: 'Bablu Mehta',
    purchaseValue: getCalculatedAmount('576000'),
    orders: 1057,
    color: '#CBF0DE',
  },
  {
    name: 'Dinesh Goyal',
    purchaseValue: getCalculatedAmount('238000'),
    orders: 1057,
    color: '#ECFAF4',
  },
];

const bottomCustomersData = [
  {
    name: 'Vijay Sharan',
    purchaseValue: getCalculatedAmount('656000'),
    orders: 0,
    color: '#08150F',
  },
  {
    name: 'Abhay Khanna',
    purchaseValue: getCalculatedAmount('594000'),
    orders: 0,
    color: '#1D3D2B',
  },
  {
    name: 'Bablu Mehta',
    purchaseValue: getCalculatedAmount('576000'),
    orders: 0,
    color: '#32664A',
  },
  {
    name: 'Dinesh Goyal',
    purchaseValue: getCalculatedAmount('238000'),
    orders: 0,
    color: '#489067',
  },
  {
    name: 'Vijay Sharan',
    purchaseValue: getCalculatedAmount('656000'),
    orders: 0,
    color: '#5DB884',
  },
  {
    name: 'Abhay Khanna',
    purchaseValue: getCalculatedAmount('594000'),
    orders: 1,
    color: '#71D29D',
  },
  {
    name: 'Bablu Mehta',
    purchaseValue: getCalculatedAmount('576000'),
    orders: 1,
    color: '#8BDBB2',
  },
  {
    name: 'Dinesh Goyal',
    purchaseValue: getCalculatedAmount('238000'),
    orders: 2,
    color: '#A9E6C8',
  },
  {
    name: 'Bablu Mehta',
    purchaseValue: getCalculatedAmount('576000'),
    orders: 2,
    color: '#CBF0DE',
  },
  {
    name: 'Dinesh Goyal',
    purchaseValue: getCalculatedAmount('238000'),
    orders: 3,
    color: '#ECFAF4',
  },
];

export const CustomersByOrderValueCard: React.FC<Props> = ({ chartType }) => {
  const [customerByOrderValue, customerByOrderValueRes] =
    useGetCustomersByOrderValueMutation();
  const workspaceId = getWorkspaceId(store.getState());
  const allAssignedCustomers = useAppSelector(getAllAssignedCustomers);
  const allAssignedCustomersIds = React.useMemo(
    () => allAssignedCustomers.map((customer) => customer.id),
    [allAssignedCustomers]
  );

  const customerId = useAppSelector(getUserData)?.inviteId;
  const [openDateRange, setOpenDateRange] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().startOf('week').toString(),
    endDate: moment().endOf('day').toString(),
  });
  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  const onOpenDatePicker = React.useCallback(() => {
    setOpenDateRange(true);
  }, [setOpenDateRange]);

  const handleViewAll = () => {
    setIsViewAll((prev) => !prev);
  };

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

  const getCustomersData = () => {
    return customerByOrderValueRes?.data ?? [];
  };

  React.useEffect(() => {
    customerByOrderValue({
      customerIds: allAssignedCustomersIds,
      sellerWorkspaceId: workspaceId,
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      sortBy: 'purchaseValue',
      sortDirection:
        chartType === 'top'
          ? SortDirection.DESCENDING
          : SortDirection.ASCENDING,
      limit: 10,
    });
  }, [dateRange, allAssignedCustomersIds]);

  const getTreeChart = () => {
    const customerData = customerByOrderValueRes.data ?? [];
    const treeData = [];
    let i = 0;
    let j = 1;

    while (i < customerData.length || j < 5) {
      const tempArray = [];
      const tempIndex = j + i;
      for (; i < Math.min(tempIndex, customerData.length); i++) {
        tempArray.push(customerData[i]);
      }
      treeData.push(tempArray);
      j++;
    }

    const parentHeight = ACTUAL_HEIGHT * 0.12;

    return (
      <View>
        {customerByOrderValueRes.isLoading ||
        customerByOrderValueRes.isError ? (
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
              { height: parentHeight },
            ]}
          >
            {treeData.map((item, treeIndex) => (
              <View style={[globalStyles.flex1, globalStyles.gap2]}>
                {item.map((data, index) => (
                  <View
                    style={[
                      globalStyles.pH16,
                      globalStyles.pV2,
                      globalStyles.borderRd4,
                      globalStyles.alignItemsCenter,
                      globalStyles.flexColAlCenterJcCenter,
                      {
                        backgroundColor:
                          chartType === 'top'
                            ? tableChips[treeIndex + index].backGroundColor
                            : tableBottomChips[treeIndex + index]
                                .backGroundColor,
                        height: parentHeight / (treeIndex + 1),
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
                      {getCalculatedAmount(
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

  const [isViewAll, setIsViewAll] = React.useState(false);
  return (
    <View
      style={[
        globalStyles.p16,
        globalStyles.gap24,
        globalStyles.borderRd16,
        {
          backgroundColor: colors['lightTheme'].white,
        },
      ]}
    >
      <View>
        <SalesChartHeader
          headerText={
            chartType === 'top'
              ? Strings.TOP_10_CUSTOMERS_BY_ORDER
              : Strings.BOTTOM_10_CUSTOMERS_BY_ORDER
          }
          datePicker={{
            onOpenDatePicker,
            openDateRange,
            startDate: dateRange.startDate,
            endDate: dateRange.endDate,
            onConfirm,
            onDismiss,
          }}
        />
        <View style={[globalStyles.flexRow, globalStyles.pV6]}>
          <Text
            style={[{ color: colors['lightTheme'].textPrimaryGrey }]}
          >{`${moment(dateRange.startDate).format('MMM DD, YYYY')} - ${moment(
            dateRange.endDate
          ).format('MMM DD, YYYY')}`}</Text>
        </View>
      </View>
      {chartType === 'top' &&
        (customerByOrderValueRes.isLoading ||
          customerByOrderValueRes.isError ||
          (customerByOrderValueRes.isSuccess &&
            customerByOrderValueRes.data?.length > 0 &&
            getTreeChart()))}
      <View>
        <View>
          <View style={globalStyles.flexRowAlCenterJcSpaceBetn}>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                globalStyles.flex90Percent,
                { color: colors['lightTheme'].textPrimaryGrey },
              ]}
            >
              Customer{' '}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textPrimaryGrey, flex: 0.57 },
              ]}
            >
              Orders{' '}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                { color: colors['lightTheme'].textPrimaryGrey, flex: 0.33 },
              ]}
            >
              Purchase{' '}
            </Text>
          </View>
          <Divider
            style={[
              globalStyles.mT4,
              { backgroundColor: colors['lightTheme'].grey25Opacity },
            ]}
          />
        </View>
        {customerByOrderValueRes.isLoading ? (
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.2}
            width={ACTUAL_WIDTH * 0.84}
            visible={false}
            shimmerStyle={{ marginVertical: 10, borderRadius: 12 }}
          />
        ) : getCustomersData().length === 0 ? (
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
          getCustomersData()
            .slice(
              0,
              isViewAll
                ? getCustomersData().length
                : getCustomersData().length > 5
                ? 5
                : getCustomersData().length
            )
            .map((data, index) => (
              <View key={index}>
                <View
                  style={[
                    globalStyles.flexRowAlCenterJcSpaceBetn,
                    globalStyles.pV8,
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.flex1,
                      globalStyles.ttHovesDemiBold12,
                      globalStyles.lineHeight20,
                      { color: colors['lightTheme'].primaryTextBlack },
                    ]}
                  >
                    {startCase(camelCase(data?.customerName))}
                  </Text>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      {
                        color: colors['lightTheme'].textPrimaryGrey,
                        flex: 0.5,
                      },
                    ]}
                  >
                    {data?.ordersPlaced}
                  </Text>
                  <View
                    style={[
                      globalStyles.pH16,
                      globalStyles.pV2,
                      globalStyles.borderRd4,
                      globalStyles.alignItemsCenter,
                      {
                        backgroundColor:
                          chartType === 'top'
                            ? tableChips[index].backGroundColor
                            : tableBottomChips[index].backGroundColor,
                        flex: 0.28,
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
                      {getCalculatedAmount(
                        String(Number(data?.purchasedValue) / 100)
                      )}
                    </Text>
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
      {customerByOrderValueRes.isSuccess &&
        customerByOrderValueRes.data.length > 5 && (
          <View
            style={[
              globalStyles.pV2,
              globalStyles.bottomBorderR16,
              globalStyles.alignItemsCenter,
            ]}
          >
            <TouchableOpacity
              style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}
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
              />
            </TouchableOpacity>
          </View>
        )}
    </View>
  );
};
