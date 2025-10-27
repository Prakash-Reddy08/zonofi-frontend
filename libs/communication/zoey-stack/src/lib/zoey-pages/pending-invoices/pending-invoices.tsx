import React, { useContext, useEffect, useState } from 'react';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import {
  Invoice,
  dispatch,
  getConfigByTableKey,
  getWorkspaceId,
  updateZoeyScreen,
  useAppSelector,
  useLazyGetInvoiceListQuery,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  LoadingSpinner,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import './pending-invoices.scss';
import { ZoeyPageContainer, ZoeyPageCustomHeader } from '../../zoey-components';
import { useReactTableCell } from '@zonofi/seller-utilities';
import moment from 'moment';
import { isNull } from 'lodash';
import { getFormattedAmount } from '@zonofi/common';

enum PaymentCodes {
  All_Payments = '',
  Pending = 'P',
  PartiallyPaid = 'PP',
  Paid = 'PD',
  Cancelled = 'C',
  OverDue = 'OD',
  UnPaid = 'UD',
}

export const PendingInvoices: React.FC = () => {
  const theme = useContext(ThemeContext).theme;

  const workspaceId = useAppSelector(getWorkspaceId);
  const [invoiceAPI, invoiceAPIResponse] = useLazyGetInvoiceListQuery();

  const [pageNo, setPageNo] = useState(1);
  const [invoiceList, setInvoiceList] = useState<Invoice[]>([]);

  const columnConfig = useAppSelector(
    getConfigByTableKey('zoeyPendingInvoice')
  );

  const getRowCellDataMap = (data: Invoice[]) => {
    return data?.map((invoice) => {
      return {
        invoice: invoice?.docNumber ?? '-',
        status: getStatus(invoice?.invoiceStatus, theme),
        customerName: {
          companyName: invoice?.customerName,
          profilePic: '',
          status: '',
          isHyperLink: false,
          onClick: () => {},
          textOverflowLimit: 25,
        },
        dueDate: !isNull(invoice?.dueDate)
          ? moment(invoice?.dueDate).format('DD/MM/YYYY')
          : '-',
        invoiceAmt: getFormattedAmount(invoice?.invoiceAmount, true),
        action: <></>,
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    SHARED_SVGS.SortIcon,
    () => {}
  );

  useEffect(() => {
    invoiceAPI({
      endDate: `${moment(new Date(), 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      pageNo: pageNo,
      pageSize: 20,
      sortBy: 'createdDate',
      sortDirection: 'DESC',
      workspaceId: workspaceId,
      invoiceStatus: 'P',
    });
  }, [pageNo]);

  useEffect(() => {
    if (invoiceAPIResponse?.isSuccess && invoiceAPIResponse?.data) {
      setInvoiceList((prevState) => [
        ...prevState,
        ...invoiceAPIResponse?.data?.invoices,
      ]);
    }
  }, [invoiceAPIResponse]);

  return (
    <ZoeyPageContainer>
      <div className="zoey-pending-invoices">
        <div className="zoey-pending-invoices-header">
          <div
            className="zoey-pending-invoices-header-action"
            onClick={() => dispatch(updateZoeyScreen('chat'))}
          >
            <COMMS_SVGS.RightArrow className="arrow" />
            <span
              style={theme.fontConfig.semiBold}
              className="comms-font-size-regular"
            >
              Back
            </span>
          </div>
        </div>
        <ZoeyPageCustomHeader
          heading="Send payment request for the pending invoices"
          subheading="Below is the list of pending invoices"
        />
        {(invoiceAPIResponse?.isLoading || invoiceAPIResponse?.isFetching) &&
        pageNo === 1 ? (
          <div style={{ display: 'flex', overflow: 'hidden', flex: 1 }}>
            <TableSkeleton columnCount={3} />
          </div>
        ) : invoiceList?.length === 0 ? (
          <div className="zoey-empty-page">
            <span style={theme.fontConfig.regular}>No Invoices Found</span>
          </div>
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(invoiceList ?? [])}
            // onScrollList={(event: any) => {
            //   const { scrollTop, clientHeight, scrollHeight } =
            //     event.currentTarget;
            //   console.log(scrollHeight - scrollTop === clientHeight);
            //   if (
            //     scrollHeight - scrollTop === clientHeight &&
            //     invoiceAPIResponse?.data?.totalInvoices &&
            //     invoiceList?.length < invoiceAPIResponse?.data?.totalInvoices &&
            //     !invoiceAPIResponse?.isLoading
            //   ) {
            //     console.log('Reached bottom');
            //     setPageNo((prevState) => prevState + 1);
            //   }
            // }}
          />
        )}
        {(invoiceAPIResponse?.isLoading || invoiceAPIResponse?.isFetching) &&
        pageNo !== 1 ? (
          <div className="zoey-empty-page">
            <LoadingSpinner size={'small'} containerStyle={{ marginTop: 5 }} />
          </div>
        ) : null}
        {!(invoiceAPIResponse?.isLoading || invoiceAPIResponse?.isFetching) &&
        invoiceList?.length !== 0 ? (
          <div className="zoey-empty-page">
            <span
              onClick={() => setPageNo((prevState) => prevState + 1)}
              style={theme.fontConfig.regular}
              className="zoey-page-load-more comms-font-size-small"
            >
              Load More
            </span>
          </div>
        ) : null}
      </div>
    </ZoeyPageContainer>
  );
};

const getTag = (
  mainText: string,
  background: string,
  color: string,
  font: any
) => {
  return (
    <div
      className="pending-invoice-tag"
      style={{
        backgroundColor: background,
      }}
    >
      <span className="comms-font-size-small" style={{ color: color, ...font }}>
        {mainText}
      </span>
    </div>
  );
};

export const getStatus = (status: string, theme: any) => {
  switch (status) {
    case PaymentCodes.All_Payments:
      return getTag(
        'All PAYMENTS',
        theme.orderStatusTags.submitted.backgroundColor,
        theme.orderStatusTags.submitted.text,
        theme.fontConfig.regular
      );
    case PaymentCodes.Cancelled:
      return getTag(
        'CANCELLED',
        theme.orderStatusTags.cancelled.backgroundColor,
        theme.orderStatusTags.cancelled.text,
        theme.fontConfig.regular
      );
    case PaymentCodes.PartiallyPaid:
      return getTag(
        'PARTIALLY PAID',
        theme.orderStatusTags.waiting.backgroundColor,
        theme.orderStatusTags.waiting.text,
        theme.fontConfig.regular
      );
    case PaymentCodes.OverDue:
      return getTag(
        'OVER DUE',
        theme.orderStatusTags.cancelled.backgroundColor,
        theme.orderStatusTags.cancelled.text,
        theme.fontConfig.regular
      );
    case PaymentCodes.Paid:
      return getTag(
        'PAID',
        theme.orderStatusTags.submitted.backgroundColor,
        theme.orderStatusTags.submitted.text,
        theme.fontConfig.regular
      );
    case PaymentCodes.Pending:
      return getTag(
        'PENDING',
        theme.orderStatusTags.waiting.backgroundColor,
        theme.orderStatusTags.waiting.text,
        theme.fontConfig.regular
      );
    case PaymentCodes.UnPaid:
      return getTag(
        'UN PAID',
        theme.orderStatusTags.waiting.backgroundColor,
        theme.orderStatusTags.waiting.text,
        theme.fontConfig.regular
      );
    default:
      return null;
  }
};
