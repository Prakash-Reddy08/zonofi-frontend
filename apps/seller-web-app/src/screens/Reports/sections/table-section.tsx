import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import React, { useContext, useEffect } from 'react';
import './section.scss';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllCfaConfig } from '../configs/all-cfa';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import {
  getWorkspaceId,
  ReportsState,
  useAppSelector,
  useCustomerCfaReportMutation,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';

interface TableSectionProps {
  reportsData: ReportsState;
  // reportResponse: CustomerCfaReportResponse;
}

const TableSection = (props: TableSectionProps) => {
  const { reportsData } = props;
  const { theme } = useContext(ThemeContext);
  const workSpaceId = useAppSelector(getWorkspaceId);
  const [reportReq, reportResponse] = useCustomerCfaReportMutation();
  const columns = useReactTableCell(
    AllCfaConfig,
    () => {},
    '',
    () => {},
    SHARED_SVGS.SortIcon,
    ''
  );

  const getString = (text: string) => {
    return (
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: '14px',
          color: '#1D1D22',
        }}
      >
        {text}
      </span>
    );
  };

  useEffect(() => {
    reportReq({
      endDate: '2024-08-20',
      startDate: '2024-05-28',
      sellerWorkspaceId: workSpaceId,
      slot: reportsData.timeFrame === 'Morning' ? '12am to 1pm' : '1pm to 12am',
      inviteId:
        reportsData.selectedCfaList.length !== 0
          ? reportsData.selectedCfaList
          : [],
    });
  }, [reportsData]);
  const getTavbleData = () => {
    return reportResponse?.data?.data.map((item) => ({
      skuCode: getString(item.sku),
      cfaName: getString(item.customername),
      productTitle: getString(item.productname),
      ordQty: getString(item.totalorders),
      orderFree: `0%`,
      ordAmt: getString(getFormattedAmount(Number(item.totalvalue) / 100)),
    }));
  };

  return (
    <div className="table-section">
      <div
        style={{
          padding: '0px 16px',
        }}
      >
        <CustomHeader
          left={['heading']}
          right={['search', 'columns', 'filter', 'break', 'pagination']}
          heading={{ text: 'All CFA’s' }}
          pagination={{
            startRecord: 0,
            endRecord: 10,
            totalRecords: 20,
            setPageNo: () => {},
            pageNo: 1,
            lastPage: 2,
            setPageSize: () => {},
            pageSize: 5,
          }}
          search={{
            placeholderText: 'Search',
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
            data={getTavbleData() || []}
            wrapperClassName={'fixActionColumn'}
          />
        )}
      </div>
    </div>
  );
};

export default TableSection;
