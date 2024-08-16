import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import React, { useContext, useEffect, useState } from 'react';
import './section.scss';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllCfaConfig } from '../configs/all-cfa';
import {
  AllInclusiveTable,
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import {
  getAppliedFilters,
  getSelectedFilterIds,
  getWorkspaceId,
  ListInputItemOptions,
  ReportsState,
  useAppSelector,
  useCustomerCfaReportMutation,
  CustomerCfaReport,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import moment from 'moment';

interface TableSectionProps {
  reportsData: ReportsState;
}

const TableSection = (props: TableSectionProps) => {
  const { reportsData } = props;
  const [openCalender, setOpenCalender] = useState(false);
  const { theme } = useContext(ThemeContext);
  const workSpaceId = useAppSelector(getWorkspaceId);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const [reportReq, reportResponse] = useCustomerCfaReportMutation();
  const columns = useReactTableCell(
    AllCfaConfig,
    () => {},
    '',
    () => {},
    SHARED_SVGS.SortIcon,
    ''
  );
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const getString = (text: string, fontSize?: string) => {
    return (
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: fontSize ?? '14px',
          color: '#1D1D22',
        }}
      >
        {text}
      </span>
    );
  };

  const getTag = (tag: string) => {
    const tagName = tag === '12am to 1pm' ? 'Morning' : 'Evening';
    return (
      <div
        style={{
          display: 'flex',
          gap: '4px',
          backgroundColor: tagName === 'Morning' ? '#FFE1D9' : '#E5F9B3',
          borderRadius: '4px',
          padding: '2px 6px',
          alignItems: 'center',
        }}
      >
        <CustomSvg svg={SHARED_SVGS.TagIcon} colors={{ fill: '#414854' }} />
        {getString(tagName, '12px')}
      </div>
    );
  };

  const getTableData = (data: CustomerCfaReport[]) => {
    return data?.map((item) => ({
      cfa: getString(item.sellerworkspacename),
      tags: getTag(item.slot),
      skuCode: getString(item.sku),
      cfaName: getString(item.customername),
      productTitle: getString(item.productname),
      ordQty: getString(item.totalorders),
      orderFree: `0%`,
      ordAmt: getString(getFormattedAmount(Number(item.totalvalue) / 100)),
    }));
  };
  useEffect(() => {
    reportReq({
      startDate: moment(reportsData?.dateSelectionRange?.startDate)
        .format('YYYY-MM-DD')
        .toString(),
      endDate: moment(reportsData?.dateSelectionRange?.endDate)
        .format('YYYY-MM-DD')
        .toString(),
      sellerWorkspaceId: workSpaceId,
      slot:
        getSelectedIds(ListInputItemOptions.tags)[0] === '1'
          ? '12am to 1pm'
          : getSelectedIds(ListInputItemOptions.tags)[0] === '2'
          ? '1pm to 12am'
          : '',
      cfaId: getSelectedIds(ListInputItemOptions.cfa)[0],
    });
  }, [
    reportsData,
    appliedFilters.listInputItem,
    workSpaceId,
    pageNo,
    pageSize,
  ]);

  return (
    <div className="table-section">
      <div
        style={{
          padding: '0px 16px',
        }}
      >
        <CustomHeader
          left={['heading']}
          right={['search', 'filter', 'calendar', 'break', 'pagination']}
          heading={{ text: 'All CFA’s' }}
          pagination={{
            startRecord: reportResponse?.data?.startRecord,
            endRecord: reportResponse?.data?.endRecord,
            totalRecords: reportResponse?.data?.totalRecords,
            setPageNo: setPageNo,
            pageNo: pageNo ?? 1,
            lastPage: Math.ceil(reportResponse?.data?.totalRecords / pageSize) ?? 20,
            pageSize: pageSize ?? 20,
            setPageSize: onSelectPage,
          }}
          search={{
            placeholderText: 'Search',
          }}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.tags,
              ListInputItemOptions.cfa,
            ],
          }}
          calendar={{
            dateSelectionRange: reportsData.dateSelectionRange,
            setDateSelectionRange: reportsData.setDateSelectionRange,
            open: openCalender,
            setOpen: setOpenCalender,
          }}
        />
      </div>
      <AppliedSmartFilterView />
      <div style={{ height: '100vh', overflow: 'auto' }}>
        {reportResponse.isLoading ? (
          <div style={{ height: '100vh', display: 'flex' }}>
            <TableSkeleton columnCount={5} />
          </div>
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getTableData(reportResponse?.data?.data ?? [])}
            wrapperClassName={'fixActionColumn'}
          />
        )}
      </div>
    </div>
  );
};

export default TableSection;
