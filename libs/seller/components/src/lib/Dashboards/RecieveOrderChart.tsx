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
  StringInputItemOptions,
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
  getCompanyCodeMap,
  getLinkedWorkspaces,
  getPrincipalWorkspaceDetails,
  getSelectedPrincipalAccount,
  getWorkspace,
  useAppSelector,
  useGenerateOtifRecivedOrdersReportMutation,
} from '@zonofi/seller-rtk-store';
import { SortTerm } from './WrapperComponent';
import { formatDate } from './OTIFChart';
import { View } from 'react-native';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { getCalculatedValue } from '@zonofi/shared';
import _ from 'lodash';

interface Data {
  name: string;
  orders: number;
  date: string;
}

export const ReceiveOrderChart = (props) => {
  const { companyName } = props;
  const companyCodeMap = useAppSelector(getCompanyCodeMap);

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
  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipalAccount);

  const loggedInUserType = useGetLoggedInUserType();
  const workspaceData = useAppSelector(getWorkspace);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const selectedLinkedWorkspaceInviteId = linkedWorkSpaces?.find(
    (x) => x.id === selectedLinkedWorkSpace?.id
  )?.inviteId;
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const distributor_id =
    loggedInUserType === 'distributor'
      ? [companyCodeMap[selectedLinkedWorkspaceInviteId]]
      : getSelectedIds(ListInputItemOptions.distributors);

  const updateSort = (newSortValue: SortTerm) => {
    setSort(newSortValue);
  };
  const getDate = (flag: string, order: OtifRecivedOrdersDetail) => {
    const date_ = new Date(order.order_date);
    if (flag === 'week') {
      return order.order_week;
    } else if (flag === 'day') {
      return date_.getDay();
    } else if (flag === 'month') {
      return date_.getMonth();
    } else {
      return 0;
    }
  };

  const calculateWeeksInRange = (start: Date, end: Date): number => {
    const millisecondsInWeek = 7 * 24 * 60 * 60 * 1000;
    const timeDifference = end.getTime() - start.getTime();
    return Math.ceil(timeDifference / millisecondsInWeek);
  };

  const calculateMonthsInRange = (start: Date, end: Date): number => {
    const diffInMonths =
      (end.getFullYear() - start.getFullYear()) * 12 +
      (end.getMonth() - start.getMonth());
    return diffInMonths >= 0 ? diffInMonths + 1 : 0;
  };

  const getLastDayOfMonth = (date: Date): Date => {
    const year = date.getFullYear();
    const month = date.getMonth() + 1;
    const lastDay = new Date(year, month, 0);
    return lastDay;
  };

  const getAbsoluteData = (flag: string, data: Data[]) => {
    const startDate = new Date(dateSelectionRange?.startDate);
    const endDate = new Date(dateSelectionRange?.endDate);
    if (flag === 'week') {
      const weeksArray: SelectDateRange[] = [];
      const currentWeek = new Date(startDate);
      const noOfWeeks = calculateWeeksInRange(startDate, endDate);
      for (let weeks = 0; weeks < noOfWeeks; weeks++) {
        const current = new Date(currentWeek);
        const nextWeek = new Date(currentWeek);
        nextWeek.setDate(currentWeek.getDate() + 7);
        weeksArray.push({
          startDate: current,
          endDate: nextWeek,
        });
        currentWeek.setDate(currentWeek.getDate() + 7);
      }
      const lastWeeks = weeksArray
        .map((week) => {
          const filteredData = data.find(
            (order) =>
              new Date(order.date) >= week.startDate &&
              new Date(order.date) <= week.endDate
          );
          // const orders =  filteredData.reduce((accumulator, currentItem) => accumulator + currentItem.orders, 0)
          // return filteredData?.map((x) => ({...x, orders: orders}))[0]
          return filteredData;
        })
        .map(
          (order, index) =>
            order || { name: `Week ${index + 1}`, orders: 0, date: '' }
        );
      return lastWeeks?.map((x, index) => ({
        ...x,
        name: `Week ${index + 1}`,
      }));
    } else if (flag === 'day') {
      const days = [1, 2, 3, 4, 5, 6, 7];
      const dataDays = data?.map((x) => new Date(x.date).getDay());
      const newData: Data[] = [];
      days?.forEach((x) => {
        if (dataDays?.includes(x)) {
          const index = dataDays.indexOf(x);
          newData?.push(data[index]);
        } else {
          newData.push({ name: `Day ${x}`, orders: 0, date: '' });
        }
      });
      return newData;
    } else if (flag === 'month') {
      const monthsArray: SelectDateRange[] = [];
      const currentMonth = new Date(startDate);
      const noOfMonths = calculateMonthsInRange(currentMonth, endDate);

      for (let months = 0; months < noOfMonths; months++) {
        const current = new Date(currentMonth);
        const nextMonth = new Date(currentMonth);
        if (months === 0) {
          nextMonth.setDate(getLastDayOfMonth(currentMonth).getDate());
        } else {
          nextMonth.setMonth(currentMonth.getMonth() + 1);
        }

        monthsArray.push({
          startDate: current,
          endDate: nextMonth,
        });
        if (months === 0) {
          currentMonth.setDate(getLastDayOfMonth(currentMonth).getDate());
        } else {
          currentMonth.setMonth(currentMonth.getMonth() + 1);
        }
      }
      monthsArray?.shift();
      const lastMonths = monthsArray
        .map((month) =>
          data.find(
            (order) =>
              new Date(order.date) >= month.startDate &&
              new Date(order.date) <= month.endDate
          )
        )
        .map(
          (order, index) =>
            order || { name: `Month ${index + 1}`, orders: 0, date: '' }
        );
      return lastMonths?.map((x, index) => ({
        ...x,
        name: `Month ${index + 1}`,
      }));
    } else {
      return data;
    }
  };

  const pascalCase = (str) => {
    return str.replace(/(\w)(\w*)/g, function (_, firstChar, remainingChars) {
      return firstChar.toUpperCase() + remainingChars.toLowerCase();
    });
  };

  useEffect(() => {
    if (
      receivedOrdersResponse?.data?.data?.otif_received_orders_details &&
      receivedOrdersResponse?.isSuccess
    ) {
      let data: Data[] = [];

      if (sort === SortTerm.VALUE) {
        const filteredData =
          receivedOrdersResponse?.data?.data?.otif_received_orders_details?.map(
            (order, index) => ({
              name: `${pascalCase(
                receivedOrdersResponse?.data?.data?.groupby_flag
              )} ${getDate(
                receivedOrdersResponse?.data?.data?.groupby_flag,
                order
              )}`,
              orders: order.order_value,
              date: order.order_date,
            })
          );
        const sortedData = filteredData.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        data = getAbsoluteData(
          receivedOrdersResponse?.data?.data?.groupby_flag,
          sortedData
        );
      } else {
        const filteredData =
          receivedOrdersResponse?.data?.data?.otif_received_orders_details?.map(
            (order, index) => ({
              name: `${pascalCase(
                receivedOrdersResponse?.data?.data?.groupby_flag
              )} ${getDate(
                receivedOrdersResponse?.data?.data?.groupby_flag,
                order
              )}`,
              orders: order.order_quantity,
              date: order.order_date,
            })
          );
        const sortedData = filteredData.sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );
        data = getAbsoluteData(
          receivedOrdersResponse?.data?.data?.groupby_flag,
          sortedData
        );
      }
      setReceivedOrdersData(data);
    }
  }, [receivedOrdersResponse, sort]);

  useEffect(() => {
    const getSelectedValues = (key) =>
      getSelectedFilterValues(appliedFilters, key);

    const cfa_id = getSelectedIds(ListInputItemOptions.cfa);
    const cfa_name = getSelectedValues(ListInputItemOptions.cfa);
    const division_id = getSelectedIds(ListInputItemOptions.divisions);
    const division_name = getSelectedValues(ListInputItemOptions.divisions);
    const product_id = appliedFilters?.stringInputItem
      ? !_.isEmpty(
          appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]
        )
        ? [appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]]
        : []
      : [];

    const distributor_name = getSelectedValues(
      ListInputItemOptions.distributors
    );
    const workspaceId =
      loggedInUserType === 'distributor'
        ? !_.isEmpty(selectedPrincipal.sellerId)
          ? selectedPrincipal.sellerId
          : selectedLinkedWorkSpace.principalWorkspaceId
        : workspaceData.id;

    const returnGroupByFlag = () => {
      switch (selectedDateId) {
        case DateFilter.Last_Month:
          return 'week';
        case DateFilter.Last_Three_Months:
          return 'month';
        case DateFilter.Last_Week:
          return 'day';
        case DateFilter.Last_SIX_Months:
          return 'month';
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

    if (
      (dateSelectionRange?.startDate &&
        dateSelectionRange?.endDate &&
        !_.isUndefined(companyCodeMap[selectedLinkedWorkspaceInviteId])) ||
      loggedInUserType !== 'distributor'
    ) {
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
        product_id,
        workspaceId,
      });
    }
  }, [
    dateSelectionRange,
    Object.keys(appliedFilters)?.length && appliedFilters,
    selectedPrincipal?.sellerId,
    loggedInUserType === 'distributor' && companyCodeMap,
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
              <Bar
                barSize={30}
                dataKey="orders"
                name="Orders"
                fill={theme.secondary}
              />
            </BarChart>
          </ResponsiveContainer>
        )
      }
      selectedDateId={selectedDateId}
      getDateSelectedId={(dateId: string) => {
        setSelectedDateId(dateId);
      }}
      containerStyles={{ maxWidth: '100%', minWidth: '100%' }}
      updateSort={updateSort}
    />
  );
};
