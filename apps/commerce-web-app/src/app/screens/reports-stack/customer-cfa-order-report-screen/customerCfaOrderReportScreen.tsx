import { getCalculatedAmount, getFormattedAmount } from '@zonofi/common';
import {
  ListInputItemOptions,
  getAppliedFilters,
  getConfigByTableKey,
  getSelectedFilterIds,
  useAppSelector,
  useCustomerCfaReportMutation,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, TogglePopUp, globalStyles } from '@zonofi/shared';
import React, { useContext } from 'react';
import { useLocation } from 'react-router-dom';

import { CustomReportLayout, ReportType } from '@zonofi/commerce-reports-stack';

interface CustomerCfaOrderReportScreenProps {}

export const CustomerCfaOrderReportScreen: React.FC<
  CustomerCfaOrderReportScreenProps
> = () => {
  const [reportReq, reportResponse] = useCustomerCfaReportMutation();
  const [reportSearchReq, reportSearchResponse] =
    useCustomerCfaReportMutation();
  const [reportEnterhReq, reportEnterResponse] = useCustomerCfaReportMutation();
  const { theme } = useContext(ThemeContext);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const location = useLocation();
  const pathName = location?.pathname;

  const reportType = pathName?.includes('customer')
    ? ReportType.CUSTOMER_ORDER_REPORT
    : ReportType.CFA_ORDER_REPORT;

  const columnConfig = useAppSelector(
    getConfigByTableKey(
      reportType === ReportType.CUSTOMER_ORDER_REPORT
        ? 'customerOrderReport'
        : 'cfaOrderReport'
    )
  );
  const summaryData = [
    reportType === ReportType.CFA_ORDER_REPORT
      ? {
          title: 'Total CFAs',
          value: reportResponse?.data?.totalCfas ?? 0,
          percentage: reportResponse?.data?.percentCfaIncrease ?? 0,
        }
      : {
          title: 'Total Customers',
          value: reportResponse?.data?.totalCustomers ?? 0,
          percentage: reportResponse?.data?.percentCustomersIncrease ?? 0,
        },
    {
      title: 'Total SKUs',
      value: reportResponse?.data?.totalSku ?? 0,
      percentage: reportResponse?.data?.percentSkuIncrease ?? 0,
    },
    {
      title: 'Total Orders',
      value: reportResponse?.data?.totalOrderCount ?? 0,
      percentage: reportResponse?.data?.percentTotalOrderValueIncrease ?? 0,
    },
    {
      title: 'Total Order Quantity',
      value: reportResponse?.data?.totalQuantity ?? 0,
      percentage: reportResponse?.data?.percentTotalQuantityIncrease ?? 0,
    },
    {
      title: 'Total Orders Amount',
      value: (
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          <div style={{ ...theme.fontConfig.semiBold, ...globalStyles.font20 }}>
            {getCalculatedAmount(
              reportResponse?.data?.totalOrderValue
                ? reportResponse?.data?.totalOrderValue?.toString()
                : '0'
            )}
          </div>
          <TogglePopUp
            heading={'Total Orders Amount'}
            value={
              getFormattedAmount(reportResponse?.data?.totalOrderValue) ?? '0'
            }
          />
        </div>
      ),
      percentage: reportResponse?.data?.percentTotalOrderValueIncrease ?? 0,
    },
  ];

  const reportData = {
    reportSearchData: reportSearchResponse?.data?.data ?? [],
    reportEnterData: reportEnterResponse?.data?.data ?? [],
    reportsData: reportResponse?.data?.data ?? [],
  };

  const isReportFetching = {
    isSearchLoading: reportSearchResponse?.isLoading,
    isEnterLoading: reportEnterResponse?.isLoading,
    isDataLoading: reportResponse?.isLoading,
  };

  const reportApiRequest = {
    reportApi: reportReq,
    reportSearchApi: reportSearchReq,
    reportEnterApi: reportEnterhReq,
  };

  const pagination = {
    startRecord: reportResponse?.data?.startRecord,
    endRecord: reportResponse?.data?.endRecord,
    totalRecords: reportResponse?.data?.totalRecords,
  };

  const onEnterPagination = {
    startRecord: reportEnterResponse?.data?.startRecord,
    endRecord: reportEnterResponse?.data?.endRecord,
    totalRecords: reportEnterResponse?.data?.totalRecords,
  };

  return (
    <CustomReportLayout
      reportData={reportData}
      isReportFetching={isReportFetching}
      reportApiRequest={reportApiRequest}
      summaryData={summaryData}
      lastUpdatedAt={reportResponse?.data?.lastUpdatedAt}
      pagination={pagination}
      onEnterPagination={onEnterPagination}
      heading={'Products'}
      reportType={reportType}
      columnConfig={columnConfig}
      additionalPayloadParams={{
        isSeller: reportType === ReportType.CFA_ORDER_REPORT ? true : false,
        ...(reportType === ReportType.CFA_ORDER_REPORT
          ? { cfaIds: getSelectedIds(ListInputItemOptions.cfaReports) }
          : { inviteIds: getSelectedIds(ListInputItemOptions.cfaCustomers) }),
      }}
      filters={[
        ListInputItemOptions.tags,
        reportType === ReportType.CFA_ORDER_REPORT
          ? ListInputItemOptions.cfaReports
          : ListInputItemOptions.cfaCustomers,
      ]}
    />
  );
};
