import { View, Text } from 'react-native';
import { SortTerm, WrapperChartComponent } from './WrapperComponent';
import React, { useContext, useEffect, useState } from 'react';
import {
  ThemeContext,
  colors,
  ListInputItemOptions,
  getSelectedFilterIds,
  getSelectedFilterValues,
  LoadingSpinner,
  StringInputItemOptions,
} from '@zonofi/shared';
import { PieChart } from './PieChart';
import { ReportsDateSelectionOptionsArray } from '../Dashboard/helpers';
import { SelectDateRange } from './DistributorReturnsChart';
import {
  useGenerateOtifOrderFulfilmentReportMutation,
  getAppliedFilters,
  useAppSelector,
  getWorkspace,
  getPrincipalWorkspaceDetails,
  getLinkedWorkspaces,
  getSelectedPrincipal,
  getSelectedPrincipalAccount,
  getCompanyCodeMap,
} from '@zonofi/seller-rtk-store';
import { formatDate } from './OTIFChart';
import _ from 'lodash';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
interface OrderFulfilmentData {
  color: string;
  value: number;
}

export const GaugeChart = (props) => {
  const { companyName } = props;
  const companyCodeMap = useAppSelector(getCompanyCodeMap);

  const { theme } = useContext(ThemeContext);
  const [selectedDateId, setSelectedDateId] = useState<string>(
    ReportsDateSelectionOptionsArray[2].label
  );
  const [sort, setSort] = useState<SortTerm>(SortTerm.VALUE);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedLinkedWorkSpace = useAppSelector(getSelectedPrincipalAccount);
  const [dateSelectionRange, setDateSelectionRange] =
    useState<SelectDateRange>();
  const appliedFilters = useAppSelector(getAppliedFilters);
  const [fetchOrderFulfilmentData, orderFulfilmentDataResponse] =
    useGenerateOtifOrderFulfilmentReportMutation();
  const [orderFulfilmentRate, setOrderFulfilmentRate] = useState<
    OrderFulfilmentData[]
  >([]);
  const [orderBouncedRate, setOrderBouncedRate] = useState<
    OrderFulfilmentData[]
  >([]);
  const loggedInUserType = useGetLoggedInUserType();
  const workspaceData = useAppSelector(getWorkspace);
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const selectedLinkedWorkspaceInviteId = linkedWorkSpaces?.find(
    (x) => x.id === selectedLinkedWorkSpace?.id
  )?.inviteId;

  const distributor_id =
    loggedInUserType === 'distributor'
      ? [companyCodeMap[selectedLinkedWorkspaceInviteId]]
      : getSelectedIds(ListInputItemOptions.distributors);

  const updateSort = (newSortValue: SortTerm) => {
    setSort(newSortValue);
  };

  useEffect(() => {
    const getSelectedValues = (key) =>
      getSelectedFilterValues(appliedFilters, key);
    const cfa_id = getSelectedIds(ListInputItemOptions.cfa);
    const cfa_name = getSelectedValues(ListInputItemOptions.cfa);
    const division_id = getSelectedIds(ListInputItemOptions.divisions);
    const division_name = getSelectedValues(ListInputItemOptions.divisions);

    const distributor_name = getSelectedValues(
      ListInputItemOptions.distributors
    );
    const product_id = appliedFilters?.stringInputItem
      ? !_.isEmpty(
          appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]
        )
        ? [appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]]
        : []
      : [];
    const workspaceId =
      loggedInUserType === 'distributor'
        ? !_.isEmpty(selectedPrincipal.sellerId)
          ? selectedPrincipal.sellerId
          : selectedLinkedWorkSpace.principalWorkspaceId
        : workspaceData.id;

    if (
      (dateSelectionRange?.startDate &&
        dateSelectionRange?.endDate &&
        !_.isUndefined(companyCodeMap[selectedLinkedWorkspaceInviteId])) ||
      loggedInUserType !== 'distributor'
    ) {
      fetchOrderFulfilmentData({
        company_name: companyName,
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
    if (
      orderFulfilmentDataResponse?.data?.data?.otif_order_fulfilment_details &&
      orderFulfilmentDataResponse?.isSuccess
    ) {
      const fulfillmentRate =
        orderFulfilmentDataResponse?.data?.data?.otif_order_fulfilment_details?.map(
          (order) => ({
            color: '#ADD219',
            value: !_.isNull(order.fulfilment_rate) ? order.fulfilment_rate : 0,
          })
        );
      const fulfilmentRateData =
        fulfillmentRate?.length > 0
          ? [
              ...fulfillmentRate,
              {
                value: 100 - fulfillmentRate[0]?.value,
                color: '#F3F4F6',
              },
            ]
          : [
              {
                value: 100,
                color: '#F3F4F6',
              },
            ];
      setOrderFulfilmentRate(fulfilmentRateData);
      const bouncedRate =
        orderFulfilmentDataResponse?.data?.data?.otif_order_fulfilment_details?.map(
          (order) => ({
            color: '#F39C26',
            value: !_.isNull(order.bounce_rate) ? order.bounce_rate : 0,
          })
        );
      const bouncedRateData =
        bouncedRate?.length > 0
          ? [
              ...bouncedRate,
              {
                value: 100 - bouncedRate[0]?.value,
                color: '#F3F4F6',
              },
            ]
          : [
              {
                value: 100,
                color: '#F3F4F6',
              },
            ];
      setOrderBouncedRate(bouncedRateData);
    }
  }, [orderFulfilmentDataResponse]);

  useEffect(() => {
    const dateRange = ReportsDateSelectionOptionsArray?.find(
      (x) => x.label === selectedDateId
    ).dateTime;
    setDateSelectionRange(dateRange);
  }, [selectedDateId]);

  const childComponent = () => {
    return (
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'center',
          // @ts-ignore
          gap: 20,
          alignItems: 'center',
          height: '100%',
          marginTop: 60,
          maxHeight: 300,
          width: '100%',
        }}
      >
        <View>
          <Text
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 18,
              color: colors.gray.color,
              textAlign: 'center',
            }}
          >
            {' '}
            Fulfilment Rate
          </Text>
          <PieChart
            data={orderFulfilmentRate}
            value={
              orderFulfilmentRate?.length > 0
                ? orderFulfilmentRate[0]?.value
                : 0
            }
          />
        </View>
        <View>
          <Text
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 18,
              color: colors.gray.color,
              textAlign: 'center',
            }}
          >
            {' '}
            Bounced Rate
          </Text>
          <PieChart
            data={orderBouncedRate}
            value={
              orderBouncedRate?.length > 0 ? orderBouncedRate[0]?.value : 0
            }
          />
        </View>
      </View>
    );
  };
  return (
    <WrapperChartComponent
      headerText="Order Fulfillment Rate"
      containerStyles={{ minWidth: 520, flexBasis: '36%' }}
      component={
        orderFulfilmentDataResponse?.isLoading ? (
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
          childComponent()
        )
      }
      selectedDateId={selectedDateId}
      showSort={false}
      getDateSelectedId={(dateId: string) => {
        setSelectedDateId(dateId);
      }}
      updateSort={updateSort}
    />
  );
};
