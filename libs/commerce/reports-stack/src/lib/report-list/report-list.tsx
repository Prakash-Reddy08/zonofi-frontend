import React, { useContext } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  TexWithTruncate,
  Theme,
  colors,
} from '@zonofi/shared';
import { ColumnConfig } from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import moment from 'moment';
import { isNaN } from 'lodash';
import { InvoiceStatusTags, PaymentStatusTags } from '@zonofi/commerce-common';
import _ from 'lodash';
import Box from '@mui/material/Box';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import './report-list.scss';

const columns: GridColDef[] = [
  {
    field: 'id', headerName: 'S.No', width: 100, headerClassName: 'headerBold'
  },
  {
    field: 'SalespersonName', headerName: 'Salesperson Name', width: 180, headerClassName: 'headerBold'
  },
  {
    field: 'Customers', headerName: 'Customers', width: 130, headerClassName: 'headerBold'
  },
  {
    field: 'CheckIns', headerName: 'CheckIns', width: 130, headerClassName: 'headerBold'
  },
  {
    field: 'NumberofOrders', headerName: 'Number of Orders', width: 180, headerClassName: 'headerBold'
  },
  {
    field: 'TotalSKU', headerName: 'Total SKU', width: 130, headerClassName: 'headerBold'
  },
  {
    field: 'Invoices', headerName: 'Invoices', width: 130, headerClassName: 'headerBold'
  },
  {
    field: 'OrderValue', headerName: 'Order Value', width: 150, headerClassName: 'headerBold'
  },
  {
    field: 'PaymentsCollectedbyUPI', headerName: 'Payments Collected by UPI', width: 250, headerClassName: 'headerBold'
  },
  {
    field: 'PaymentscollectedbyCash', headerName: 'Payments collected by Cash', width: 250, headerClassName: 'headerBold'
  },
  {
    field: 'PaymentsCollectedbyCheque', headerName: 'Payments Collected by Cheque', width: 270, headerClassName: 'headerBold'
  },
  {
    field: 'TotalPaymentsCollected', headerName: 'Total Payments Collected', width: 210, headerClassName: 'headerBold'
  },
];

const rows = [
  { id: 1, SalespersonName: 'Latif Khan', Customers: 2, CheckIns: 4, NumberofOrders: 4, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 2, SalespersonName: 'Sales Operator-1', Customers: 2, CheckIns: 0, NumberofOrders: 3, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 3, SalespersonName: 'Thor', Customers: 2, CheckIns: 1, NumberofOrders: 2, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 4, SalespersonName: 'S-Sales', Customers: 1, CheckIns: 2, NumberofOrders: 1, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 5, SalespersonName: 'Sales Manager-1', Customers: 1, CheckIns: 2, NumberofOrders: 6, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 6, SalespersonName: 'Sales Demo', Customers: 2, CheckIns: 4, NumberofOrders: 8, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 7, SalespersonName: 'Latif Khan', Customers: 2, CheckIns: 4, NumberofOrders: 4, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 8, SalespersonName: 'Sales Operator-1', Customers: 2, CheckIns: 0, NumberofOrders: 3, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 9, SalespersonName: 'Thor', Customers: 2, CheckIns: 1, NumberofOrders: 2, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 10, SalespersonName: 'S-Sales', Customers: 1, CheckIns: 2, NumberofOrders: 1, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 11, SalespersonName: 'Sales Manager-1', Customers: 1, CheckIns: 2, NumberofOrders: 6, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 12, SalespersonName: 'Sales Demo', Customers: 2, CheckIns: 4, NumberofOrders: 8, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 13, SalespersonName: 'Latif Khan', Customers: 2, CheckIns: 4, NumberofOrders: 4, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 14, SalespersonName: 'Sales Operator-1', Customers: 2, CheckIns: 0, NumberofOrders: 3, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 15, SalespersonName: 'Thor', Customers: 2, CheckIns: 1, NumberofOrders: 2, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 16, SalespersonName: 'S-Sales', Customers: 1, CheckIns: 2, NumberofOrders: 1, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 17, SalespersonName: 'Sales Manager-1', Customers: 1, CheckIns: 2, NumberofOrders: 6, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 18, SalespersonName: 'Sales Demo', Customers: 2, CheckIns: 4, NumberofOrders: 8, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 19, SalespersonName: 'Latif Khan', Customers: 2, CheckIns: 4, NumberofOrders: 4, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 20, SalespersonName: 'Sales Operator-1', Customers: 2, CheckIns: 0, NumberofOrders: 3, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 21, SalespersonName: 'Thor', Customers: 2, CheckIns: 1, NumberofOrders: 2, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 22, SalespersonName: 'S-Sales', Customers: 1, CheckIns: 2, NumberofOrders: 1, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 23, SalespersonName: 'Sales Manager-1', Customers: 1, CheckIns: 2, NumberofOrders: 6, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 24, SalespersonName: 'Sales Demo', Customers: 2, CheckIns: 4, NumberofOrders: 8, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 25, SalespersonName: 'Latif Khan', Customers: 2, CheckIns: 4, NumberofOrders: 4, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 26, SalespersonName: 'Sales Operator-1', Customers: 2, CheckIns: 0, NumberofOrders: 3, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 27, SalespersonName: 'Thor', Customers: 2, CheckIns: 1, NumberofOrders: 2, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 28, SalespersonName: 'S-Sales', Customers: 1, CheckIns: 2, NumberofOrders: 1, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 29, SalespersonName: 'Sales Manager-1', Customers: 1, CheckIns: 2, NumberofOrders: 6, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 30, SalespersonName: 'Sales Demo', Customers: 2, CheckIns: 4, NumberofOrders: 8, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 31, SalespersonName: 'Latif Khan', Customers: 2, CheckIns: 4, NumberofOrders: 4, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 32, SalespersonName: '6 Total Salespersons', Customers: '6 Total Customers', CheckIns: '8 Total Checkins', NumberofOrders: '12 Total Orders', TotalSKU: '0 Total SKUs', Invoices: null, OrderValue: '₹11,05,005.24 Total Order Value', PaymentsCollectedbyUPI: '0 Total Payments Collected by UPI', PaymentscollectedbyCash: '0 Total Payments Collected by Cash', PaymentsCollectedbyCheque: '0 Total Payments Collected by Cheque', TotalPaymentsCollected: '-' },
];

interface ReportListProps {
  reportsData: any[];
  setSortBy: React.Dispatch<React.SetStateAction<string>>;
  sortDirection: string;
  setSortDirection: React.Dispatch<React.SetStateAction<string>>;
  columnConfig: Record<any, ColumnConfig>;
  fetchTeamMember?: (teamMemberId: string) => void;
  setOpenTeamDetailsDrawer?: (val: boolean) => void;
  startRecord: number;
}

export const getReportTag = (tag: string, theme: Theme) => {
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
      <CustomSvg svg={SHARED_SVGS?.TagIcon} colors={{ fill: '#414854' }} />
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: 12,
          color: '#1D1D22',
        }}
      >
        {tagName}
      </span>
    </div>
  );
};

export const ReportList: React.FC<ReportListProps> = ({
  reportsData,
  setSortBy,
  sortDirection,
  setSortDirection,
  columnConfig,
  fetchTeamMember,
  setOpenTeamDetailsDrawer,
  startRecord,
}) => {
  const { theme } = useContext(ThemeContext);
  // const columns = useReactTableCell(
  //   columnConfig,
  //   setSortBy,
  //   sortDirection,
  //   setSortDirection,
  //   SHARED_SVGS.SortIcon,
  //   ''
  // );

  const getTableData = (data: any[]) => {
    return data?.map((item, index) => ({
      sNo: item?.isFooter ? '' : startRecord + index,
      customerName:
        typeof item?.customerfirmname === 'string' ||
          typeof item?.companyName === 'string' ||
          typeof item?.customername === 'string' ||
          typeof item?.customerName === 'string' ? (
          <TexWithTruncate
            title={
              item?.customerfirmname ||
              item?.companyName ||
              item?.customername ||
              item?.customerName
            }
            truncateValue={20}
          />
        ) : (
          item?.customerfirmname ||
          item?.companyName ||
          item?.customername ||
          item?.customerName
        ),
      cfa: <TexWithTruncate title={item?.cfaname} truncateValue={20} />,
      tags: getReportTag(item?.slot, theme),
      skuCode: (
        <div
          style={{
            color: '#33A7E8',
            ...theme.fontConfig.regular,
            textDecoration: 'underline',
          }}
        >
          {item?.sku}
        </div>
      ),
      productTitle: (
        <TexWithTruncate title={item?.productname} truncateValue={20} />
      ),
      orderDate:
        item?.orderdate && !_.isEmpty(item?.orderdate)
          ? moment(item?.orderdate).format('Do MMM, YYYY')
          : item?.orderdate,
      orderQty: item?.totalqty,
      orders: item?.totalorders ?? '0',
      orderAmt: getFormattedAmount(Number(item?.totalvalue) / 100),
      orderNumber:
        item?.refordernumber ?? item?.orderNumber ?? '<Not-Available>',
      createdDate: item?.created_at
        ? moment(item?.created_at).format('Do MMM, YYYY')
        : '-',
      cfaName:
        typeof item?.cfaname === 'string' ? (
          <TexWithTruncate title={item?.cfaname} truncateValue={20} />
        ) : (
          item?.cfaname
        ),
      salesrepName:
        typeof item?.salesteammembername === 'string' ? (
          <TexWithTruncate
            title={item?.salesteammembername}
            truncateValue={20}
          />
        ) : (
          item?.salesteammembername
        ),
      totalSku: item?.skucount ?? '-',
      totalOrderValue:
        typeof item?.netordervalue === 'string'
          ? getFormattedAmount(Number(item?.netordervalue) / 100)
          : item?.netordervalue ?? '-',
      salespersonName:
        typeof item?.salesPersonsName === 'string' ? (
          <TexWithTruncate
            title={item?.salesPersonsName}
            truncateValue={20}
            textWithHyperLink={true}
            color={colors.vividSkyBlue.color}
            onClickAction={() => {
              fetchTeamMember && fetchTeamMember(item?.salesTeamMemberId ?? '');
              setOpenTeamDetailsDrawer && setOpenTeamDetailsDrawer(true);
            }}
          />
        ) : (
          item?.salesPersonsName ?? '-'
        ),
      customers: item?.customers ?? '-',
      checkIns: item?.checkins ?? '-',
      numberOfOrders: item?.noOfOrders ?? '-',
      totalSKU: item?.totalSku ?? '-',
      orderValue:
        typeof item?.totalValue === 'string' || item?.orderValue === 'string'
          ? getFormattedAmount(
            Number(item?.orderValue ?? item?.totalValue) / 100
          )
          : (item?.orderValue || item?.totalValue) ?? '-',
      invoices: item?.totalInvoices ?? '-',
      totalPaymentsCollected: item?.paymentCollected
        ? typeof item?.paymentCollected === 'string'
          ? Number(item?.paymentCollected)?.toFixed(2)
          : item?.paymentCollected
        : '-',
      paymentsCollectedByUPI: item?.paymentCollectedByUpi
        ? typeof item?.paymentCollectedByUpi === 'string'
          ? Number(item?.paymentCollectedByUpi)?.toFixed(2)
          : item?.paymentCollectedByUpi
        : '-',
      paymentsCollectedByCash: item?.paymentCollectedByCash
        ? typeof item?.paymentCollectedByUpi === 'string'
          ? Number(item?.paymentCollectedByCash)?.toFixed(2)
          : item?.paymentCollectedByCash
        : '-',
      paymentsCollectedByCheque: item?.paymentCollectedByCheque
        ? typeof item?.paymentCollectedByCheque === 'string'
          ? Number(item?.paymentCollectedByCheque)?.toFixed(2)
          : item?.paymentCollectedByCheque
        : '-',
      noOfOrders: item?.totalOrders ?? item?.noOfOrders ?? '-',
      noOfInvoices: item?.totalInvoices ?? '-',
      invoicesValue: item?.totalInvoicesValue
        ? typeof item?.totalInvoicesValue === 'string'
          ? getFormattedAmount(Number(item?.totalInvoicesValue ?? 0) / 100)
          : item?.totalInvoicesValue
        : '-',
      totalPendingInvoices: item?.totalPendingInvoices ?? '-',
      pendingInvoicesValue:
        typeof item?.totalPendingInvoicesValue === 'string'
          ? getFormattedAmount(
            Number(item?.totalPendingInvoicesValue ?? 0) / 100
          )
          : item?.totalPendingInvoicesValue,
      creditLimit: item?.creditLimit ?? '',
      totalOutstanding: item?.totalOutstandingAmount
        ? typeof item?.totalOutstandingAmount === 'string'
          ? getFormattedAmount(Number(item?.totalOutstandingAmount ?? 0) / 100)
          : item?.totalOutstandingAmount
        : '-',
      totalOutstandingAmount: item?.outstandingAmount
        ? typeof item?.outstandingAmount === 'string'
          ? getFormattedAmount(Number(item?.outstandingAmount ?? 0) / 100)
          : item?.outstandingAmount
        : '-',
      state: item?.state ?? '-',
      district: item?.district ?? '-',
      pincode: item?.pincode ?? '-',

      sku:
        typeof item?.sku === 'string' ? (
          <TexWithTruncate title={item?.sku} truncateValue={20} />
        ) : (
          item?.sku
        ),
      productName:
        typeof item?.productname === 'string' ? (
          <TexWithTruncate title={item?.productname} truncateValue={20} />
        ) : (
          item?.productname
        ),
      category: item?.Category,
      division: item?.Division ?? '-',
      totalQty: item?.quantity,
      avgSellingPrice: item?.asp
        ? typeof item?.asp === 'string'
          ? getFormattedAmount(
            (!isNaN(Number(item?.asp)) ? Number(item?.asp) : 0) / 100
          )
          : item?.asp
        : '-',
      totalOrders: item?.totalOrders,
      totalValue: item?.totalValue
        ? typeof item?.totalValue === 'string'
          ? getFormattedAmount(
            (!isNaN(Number(item?.totalValue))
              ? Number(item?.totalValue)
              : 0) / 100
          )
          : item?.totalValue
        : '-',
      invoiceNumber: item?.docNumber ?? item?.invoiceNumber ?? '-',
      status:
        item?.invoicestatus && !_.isEmpty(item?.invoicestatus) ? (
          <InvoiceStatusTags invoiceStatus={item?.invoicestatus} />
        ) : _.isEmpty(item?.invoicestatus) ? (
          ''
        ) : (
          '-'
        ),
      invoiceDate:
        item?.invoiceDate && !_.isEmpty(item?.invoiceDate)
          ? moment(item?.invoiceDate).format('Do MMM, YYYY')
          : '',
      invoiceValue:
        typeof item?.invoiceValue === 'string' ||
          typeof item?.totalValue === 'string'
          ? getFormattedAmount(
            Number(item?.invoiceValue || item?.totalValue) / 100
          )
          : item?.invoiceValue ?? item?.totalValue ?? '-',
      dueDate: item?.dueDate
        ? moment(item?.dueDate).format('Do MMM, YYYY')
        : '-',
      numberOfSKUs: item?.numberOfSKUs ?? '-',
      dispatchDocNumber: item?.dispatchDocNumber ?? '-',
      dispacthDate: item?.dispatchDate
        ? moment(item?.dispatchDate).format('Do MMM, YYYY')
        : '-',
      paymentID: item?.paymentId ?? '-',
      amountPaid: item?.amountPaid
        ? getFormattedAmount(Number(item?.amountPaid) / 100)
        : '-',
      checkInDate:
        item?.checkInDate && typeof item?.checkInDate === 'string'
          ? moment(item?.checkInDate).format('Do MMM, YYYY')
          : item?.checkInDate ?? '-',
      paymentCollectedValue: item?.paymentCollectedValue ?? '-',
      trasactionDate:
        (item?.transactionDate || item?.paymentDate) &&
          (!_.isEmpty(item?.transactionDate) || !_.isEmpty(item?.paymentDate))
          ? moment(item?.transactionDate ?? item?.paymentDate).format(
            'Do MMM, YYYY'
          )
          : '',
      referenceNumber:
        typeof item?.referenceNumber === 'string' ? (
          <TexWithTruncate title={item?.referenceNumber} truncateValue={20} />
        ) : (
          item?.referenceNumber ?? '-'
        ),
      bankTransactionID: item?.bankTransactionId ?? '-',
      paymentMode: item?.paymentMode ?? '-',
      transactionType: item?.transactionType ?? '-',
      transactionValue:
        typeof item?.transactionValue === 'string'
          ? getFormattedAmount(
            (!isNaN(Number(item?.transactionValue))
              ? Number(item?.transactionValue)
              : 0) / 100
          )
          : item?.transactionValue ?? '-',
      paymentStatus:
        typeof item?.status === 'string' ? (
          <PaymentStatusTags paymentStatus={item?.status} />
        ) : _.isEmpty(item?.status) ? (
          item?.status
        ) : (
          ''
        ),
      collectedBy: item?.collectedBy ?? '-',
      noOfCheckins: item?.checkins ?? '-',
      salesPersonName: item?.salesPersonsName ?? '-',
      style: {
        ...(item?.isFooter
          ? {
            backgroundColor: '#fff',
            boxShadow: 'rgba(0, 0, 0, 0.16) 0px 0px 3px 0.5px',
          }
          : {}),
      },
    }));
  };

  // Separate the last row from the main rows
  const mainRows = rows.slice(0, -1);
  const lastRow = rows[rows.length - 1];

  // Function to get alternating row classes
  const getRowClass = (params) => {
    if (params.id === lastRow.id) {
      return 'sticky-footer';
    }
    return params.indexRelativeToCurrentPage % 2 === 0
      ? 'alternate-row-white'
      : 'alternate-row-gray';
  };

  return (
    // <AllInclusiveTable
    //   columns={columns}
    //   data={getTableData(reportsData ?? [])}
    //   isLastColumnFixed={true}
    //   wrapperClassName={'fixLastRow'}
    // />

    // <Box className="report_main_table">
    //   <Box className='top_sec' sx={{ flex: 1 }}>
    //     <DataGrid
    //       rows={mainRows}
    //       columns={columns}
    //       // columns={columns.map((column, index) => ({
    //       //   ...column,
    //       //   // Apply sticky to the first column only, adjust based on your needs
    //       //   headerClassName: index === 0 ? 'sticky-column' : '',
    //       //   cellClassName: index === 0 ? 'sticky-column' : '',
    //       // }))}
    //       getRowClassName={getRowClass}
    //       rowHeight={60}
    //       // initialState={{
    //       //   pagination: {
    //       //     paginationModel: {
    //       //       pageSize: 10,
    //       //     },
    //       //   },
    //       // }}
    //       // pageSizeOptions={[20]}
    //       sx={{
    //         '& .MuiDataGrid-columnHeaders': {
    //           fontWeight: 'bold',
    //         },
    //         '& .MuiDataGrid-footerContainer': {
    //           display: 'none', // Hide default footer pagination
    //         },
    //         '& .sticky-column': {
    //           position: 'sticky',
    //           left: 0,
    //           background: 'white',
    //           zIndex: 1,
    //         },
    //       }}
    //     />
    //   </Box>
    //   {/* Sticky Footer */}
    //   <Box className="sticky-footer">
    //     {columns.map((column) => (
    //       <div key={column.field} className='footer_last_row'>
    //         {lastRow[column.field]}
    //       </div>
    //     ))}
    //   </Box>
    // </Box>

    <Box className="report_main_table" sx={{ display: 'flex' }}>
      {/* Fixed First Column */}
      <Box className="first-column" sx={{ flexShrink: 0, width: '100px', }}>
        {/* Header for the First Column */}
        {columns.length > 0 && (
          <Box className="firstcol_head" sx={{}}>
            {columns[0].headerName}
          </Box>
        )}
        {/* First Column Data */}
        <Box className="first-column-rows" sx={{}}>
          {mainRows.map((row) => (
            <Box className="firstcol_rowdata"
              key={row.id}
              sx={{
                backgroundColor: row.id % 2 === 0 ? 'rgb(247, 249, 253)' : '#fff',
              }}
            >
              {row[columns[0]?.field]} {/* Check if columns[0] exists */}
            </Box>
          ))}
        </Box>
        {/* Sticky Footer (First Column Last Row) */}
        {lastRow && columns.length > 0 && (
          <Box className="first-column-footer" sx={{ padding: '16px', backgroundColor: 'white', borderTop: '1px solid #ddd', position: 'sticky', bottom: 0 }}>
            {lastRow[columns[0]?.field]}
          </Box>
        )}
      </Box>

      {/* Main DataGrid without the First Column */}
      <Box className="main_data_section" sx={{ flex: 1, }}>
        <DataGrid
          rows={mainRows}
          columns={columns.slice(1)}
          getRowClassName={getRowClass}
          rowHeight={42}
          sx={{
            '& .MuiDataGrid-columnHeaders': {
              fontWeight: 'bold',
            },
            '& .MuiDataGrid-footerContainer': {
              display: 'none', // Hide default footer pagination
            },
          }}
        />
        {/* Sticky Footer for Remaining Columns */}
        {lastRow && columns.length > 1 && (
          <Box className="remaining-footer" sx={{}}>
            {columns.slice(1).map((column) => (
              <Box key={column.field} sx={{ padding: '16px', flex: 1 }}>
                {lastRow[column.field]}
              </Box>
            ))}
          </Box>
        )}
      </Box>
    </Box>



    // <Box sx={{ height: '78vh', width: '100%' }}>
    //   <DataGrid
    //     rows={rows}
    //     columns={columns}
    //     getRowClassName={(params) => {
    //       // Apply sticky class to the last row
    //       if (params.id === rows[rows.length - 1].id) {
    //         return 'sticky-last-row';
    //       }
    //       return params.indexRelativeToCurrentPage % 2 === 0
    //         ? 'alternate-row-white' // Even rows
    //         : 'alternate-row-gray'; // Odd rows
    //     }}
    //     sx={{
    //       '& .MuiDataGrid-columnHeaders': {
    //         fontWeight: 'bold', // Makes the column header text bold
    //       },
    //       '.MuiDataGrid-virtualScroller': {
    //         overflow: 'auto',
    //         paddingBottom: '50px', // Leave space for the sticky row
    //       },
    //       '.MuiDataGrid-row:last-of-type': {
    //         position: 'sticky',
    //         bottom: 0,
    //         zIndex: 1,
    //         backgroundColor: 'white', // Adjust based on your theme
    //         boxShadow: '0 -2px 5px rgba(0, 0, 0, 0.1)',
    //       },
    //     }}

    //   // checkboxSelection
    //   // disableRowSelectionOnClick
    //   />
    // </Box>

  );
};

export default ReportList;
