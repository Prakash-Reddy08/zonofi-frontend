import { AllInclusiveTable, ChartSkeleton, ThemeContext } from '@zonofi/shared';
import { useNavigate } from 'react-router-dom';

import React, { useContext, useEffect } from 'react';
import { HomeCard } from '../../HomeCard/HomeCard';
import {
  RecentInvoicesReportResponse,
  getUserData,
  useGetLoggedInUserType,
  useLazyRecentInvoiceReportQuery,
} from '@zonofi/seller-rtk-store';
import '../LatestActivityReport.scss';

import {
  ColumnConfig,
  getWorkspaceId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';

export const RecentInvoicesReport: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();

  const cfaId = useAppSelector(getUserData).cfaIDs?.[0];
  const workspaceId = useAppSelector(getWorkspaceId);

  const [fetchRecentInvoice, fetchRecentInvoiceResponse] =
    useLazyRecentInvoiceReportQuery();

  const columnConfig: Record<any, ColumnConfig> = {
    invoiceId: {
      name: 'Invoice ID',
      isComponent: true,
    },
    date: {
      name: 'Date',
    },

    value: {
      name: 'Value',
    },
    customer: {
      name: 'Customer',
    },
    status: {
      name: 'Status',
      isComponent: true,
    },
    qty: {
      name: 'QTY',
    },
  };

  const getRowCellDataMap = (data: RecentInvoicesReportResponse[]) => {
    return data?.map((item) => {
      const isSubmitted = item?.status === 'Submitted' ? '#B1C4ED' : '#B1D7A4';

      return {
        invoiceId: (
          <button
            onClick={() =>
              navigate(
                `/admin/invoices/details?id=${item?.invoiceid}&inviteId=${item.inviteid}`
              )
            }
            type="button"
            className="recent-id"
          >
            {item?.docnumber}
          </button>
        ),
        date: item?.invoicedate,
        qty: item?.qty,
        value: item?.totalvalue,
        customer: item?.customername,
        status: (
          <span
            style={{
              background: isSubmitted,
              padding: '8px',
              color: 'black',
              borderRadius: '4px',
            }}
          >
            {item?.status}
          </span>
        ),
      };
    });
  };

  const columns = useReactTableCell(columnConfig);

  useEffect(() => {
    if (loggedInUserType === 'cfa') {
      fetchRecentInvoice({
        sellerWorkspaceId: workspaceId,
        cfaId: cfaId,
      });
    } else {
      fetchRecentInvoice({
        sellerWorkspaceId: workspaceId,
      });
    }
  }, []);

  return (
    <HomeCard
      title="Recent Invoices"
      headerBtnText="Go to Invoices Page"
      onClickTitleBtn={() => {
        navigate('/admin/Invoices');
      }}
    >
      {fetchRecentInvoiceResponse?.isLoading ? (
        <div className="recent-latest-chart-skeleton">
          <ChartSkeleton />
        </div>
      ) : fetchRecentInvoiceResponse?.isError ||
        fetchRecentInvoiceResponse?.data?.length === 0 ? (
        <span
          className="recent-latest-no-data-table"
          style={{ ...theme.fontConfig.regular }}
        >
          No data found
        </span>
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(fetchRecentInvoiceResponse?.data ?? [])}
        />
      )}
    </HomeCard>
  );
};
