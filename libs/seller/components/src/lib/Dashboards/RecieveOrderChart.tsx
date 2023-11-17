import React, { useContext, useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { WrapperChartComponent } from './WrapperComponent';
import {
  ListInputItemOptions,
  LoadingSpinner,
  ThemeContext,
  getSelectedFilterIds,
  getSelectedFilterValues,
} from '@zonofi/shared';
import { ReportsDateSelectionOptionsArray } from '../Dashboard/helpers';
import { SelectDateRange } from './DistributorReturnsChart';
import { DateFilter } from '../Dashboard/enum';
import {
  OtifRecivedOrdersDetail,
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  getWorkspace,
  useAppSelector,
  useGenerateOtifRecivedOrdersReportMutation,
} from '@zonofi/seller-rtk-store';
import { SortTerm } from './WrapperComponent';
import { formatDate } from './OTIFChart';
import { View } from 'react-native';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { getCalculatedValue } from '@zonofi/shared';

// const data = [
//   {
//     name: 'Week 1',
//     orders: 2400,
//   },
//   {
//     name: 'Week 2',
//     orders: 1398,
//   },
//   {
//     name: 'Week 3',
//     orders: 9800,
//   },
//   {
//     name: 'Week 4',
//     orders: 3908,
//   },
// ];

interface Data {
  name: string;
  orders: number;
}

export const ReceiveOrderChart = ({ companyName }) => {
  const { theme } = useContext(ThemeContext);
  const [selectedDateId, setSelectedDateId] = useState<string>(
    ReportsDateSelectionOptionsArray[2].label
  );
  const [dateSelectionRange, setDateSelectionRange] =
    useState<SelectDateRange>();
  const [fetchReceivedOrders, receivedOrdersResponse] =
    useGenerateOtifRecivedOrdersReportMutation();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [sort, setSort] = useState<SortTerm>(SortTerm.VALUE);
  const [receivedOrderData, setReceivedOrdersData] = useState<Data[]>([]);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const loggedInUserType = useGetLoggedInUserType();
  const workspaceData = useAppSelector(getWorkspace);

  const updateSort = (newSortValue: SortTerm) => {
    setSort(newSortValue);
  };
  const getDate = (flag: string, order: OtifRecivedOrdersDetail) => {
    const date_ = new Date(order.order_date);
    if (flag === 'week') {
      return order.order_week
    } else if (flag === 'day') {
      return date_.getDay()
    } else if (flag === 'month') {
      return order.order_month
    } else {
      return ''
    }

  };

  console.log('receivedOrderData', receivedOrderData)

  useEffect(() => {
    if (
      receivedOrdersResponse?.data?.data?.otif_received_orders_details &&
      receivedOrdersResponse?.isSuccess
    ) {
      let data: Data[] = [];

      if (sort === SortTerm.VALUE) {
        data =
          receivedOrdersResponse?.data?.data?.otif_received_orders_details?.map(
            (order, index) => ({
              name: `${receivedOrdersResponse?.data?.data?.groupby_flag} ${
                getDate(receivedOrdersResponse?.data?.data?.groupby_flag, order)
              }`,
              orders: order.order_value,
            })
          );
      } else {
        data =
          receivedOrdersResponse?.data?.data?.otif_received_orders_details?.map(
            (order, index) => ({
              name: `${receivedOrdersResponse?.data?.data?.groupby_flag} ${
                index + 1
              }`,
              orders: order.order_quantity,
            })
          );
      }
      setReceivedOrdersData(data);
    }
  }, [receivedOrdersResponse, sort]);

  useEffect(() => {
    const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
    const getSelectedValues = (key) =>
      getSelectedFilterValues(appliedFilters, key);

    const cfa_id = getSelectedIds(ListInputItemOptions.cfa)[0];
    const cfa_name = getSelectedValues(ListInputItemOptions.cfa)[0];
    const division_id = getSelectedIds(ListInputItemOptions.divisions)[0];
    const division_name = getSelectedValues(ListInputItemOptions.divisions)[0];
    const distributor_id = getSelectedIds(ListInputItemOptions.distributors)[0];
    const distributor_name = getSelectedValues(
      ListInputItemOptions.distributors
    )[0];
    const workspaceId =
      loggedInUserType === 'distributor'
        ? selectedPrincipal?.sellerId
        : workspaceData.id;

    const returnGroupByFlag = () => {
      switch (selectedDateId) {
        case DateFilter.Last_Month:
          return 'week';
        case DateFilter.Last_Three_Months:
          return 'month';
        case DateFilter.Last_Week:
          return 'day';
        case DateFilter.This_Week:
          return 'day';
        case DateFilter.This_Month:
          return 'week';
        case DateFilter.Last_Year:
          return 'month';
        case DateFilter.This_Year:
          return 'month';
        default:
          return 'week';
      }
    };

    if (dateSelectionRange?.startDate && dateSelectionRange?.endDate) {
      fetchReceivedOrders({
        company_name: companyName,
        groupby_flag: returnGroupByFlag(),
        from_order_date: formatDate(dateSelectionRange?.startDate),
        to_order_date: formatDate(dateSelectionRange?.endDate),
        cfa_id,
        cfa_name,
        division_id,
        division_name,
        distributor_id,
        distributor_name,
        workspaceId,
      });
    }
  }, [
    dateSelectionRange,
    Object.keys(appliedFilters)?.length && appliedFilters,
    selectedPrincipal?.sellerId,
  ]);

  useEffect(() => {
    const dateRange = ReportsDateSelectionOptionsArray?.find(
      (x) => x.label === selectedDateId
    ).dateTime;
    setDateSelectionRange(dateRange);
  }, [selectedDateId]);

  return (
    <WrapperChartComponent
      headerText="Received Order"
      component={
        receivedOrdersResponse?.isLoading ? (
          <View
            style={{
              height: 300,
              flexDirection: 'row',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <LoadingSpinner size={'small'} />
          </View>
        ) : (
          <ResponsiveContainer width={'100%'} height={300} debounce={50}>
            <BarChart
              data={receivedOrderData}
              margin={{
                top: 5,
                bottom: 5,
              }}
            >
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="name"
                tickLine={false}
                axisLine={false}
                style={{ ...theme.fontConfig.regular, fontSize: 12 }}
              />
              <YAxis
                dataKey={'orders'}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => getCalculatedValue(value)}
                style={{ ...theme.fontConfig.regular, fontSize: 12 }}
              />
              <Tooltip />
              <Legend />
              <Bar barSize={30} dataKey="orders" name="Orders" fill="#00AAE7" />
            </BarChart>
          </ResponsiveContainer>
        )
      }
      selectedDateId={selectedDateId}
      getDateSelectedId={(dateId: string) => {
        setSelectedDateId(dateId);
      }}
      updateSort={updateSort}
    />
  );
};
