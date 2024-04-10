import React from 'react';
import { Text, View } from 'react-native';
import { SalesChartHeader } from './sales-chart-header';
import moment from 'moment';
import { ACTUAL_HEIGHT, Strings } from '../constants';
import { colors, globalStyles } from '../styles';
import { getCalculatedAmount } from '../helpers';
import Icon from 'react-native-easy-icon';
import { Divider } from 'react-native-paper';
import { TouchableOpacity } from 'react-native-gesture-handler';

interface Props {
  chartType: 'top' | 'bottom';
}

export const CustomersByOrderValueCard: React.FC<Props> = ({ chartType }) => {
  const [openDateRange, setOpenDateRange] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().startOf('day').toString(),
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

  const getCustomersData = () => {
    if (chartType === 'top') return topCustomersData;
    return bottomCustomersData;
  };

  const getTreeChart = () => {
    const customerData = getCustomersData();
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
                        : tableBottomChips[treeIndex + index].backGroundColor,
                    height: parentHeight / item.length,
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
                  {data.purchaseValue}
                </Text>
              </View>
            ))}
          </View>
        ))}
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
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <SalesChartHeader
        headerText={
          chartType === 'top'
            ? Strings.TOP_10_CUSTOMERS_BY_ORDER
            : Strings.BOTTOM_10_CUSTOMERS_BY_ORDER
        }
        datePicker={{
          openDateRange,
          startDate: dateRange.startDate,
          endDate: dateRange.endDate,
          onConfirm,
          onDismiss,
        }}
      />

      {chartType === 'top' && getTreeChart()}
      <View>
        <View style={globalStyles.flexRowAlCenterJcSpaceBetn}>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textPrimaryGrey },
            ]}
          >
            Customer{' '}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textPrimaryGrey },
            ]}
          >
            Orders{' '}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textPrimaryGrey },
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
      {getCustomersData()
        .slice(0, isViewAll ? getCustomersData().length : 5)
        .map((customer, index) => (
          <View key={index}>
            <View style={globalStyles.flexRowAlCenterJcSpaceBetn}>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].primaryTextBlack },
                ]}
              >
                {customer.name}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].textPrimaryGrey },
                ]}
              >
                {customer.orders}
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
                  {customer.purchaseValue}
                </Text>
              </View>
            </View>
            <Divider
              style={[
                globalStyles.mT4,
                { backgroundColor: colors['lightTheme'].grey25Opacity },
              ]}
            />
          </View>
        ))}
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
    </View>
  );
};
