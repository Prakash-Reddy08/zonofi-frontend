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
  PRINCIPAL_COMMERCE_APP_ROUTES,
  ALL_ROUTES,
  DrillDownText,
} from '@zonofi/shared';
import {
  ColumnConfig,
  dispatch,
  SiftScreenEnum,
  updateAppliedFiltersByScreenAndValue,
} from '@zonofi/seller-rtk-store';
import { getFormattedAmount } from '@zonofi/common';
import moment from 'moment';
import { isNaN } from 'lodash';
import { InvoiceStatusTags, PaymentStatusTags } from '@zonofi/commerce-common';
import _ from 'lodash';
import Box from '@mui/material/Box';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { ReportType } from '@zonofi/commerce-reports-stack';
import { useNavigate } from 'react-router-dom';
import './report-list.scss';

const columns: GridColDef[] = [
  {
    field: 'id', headerName: 'S.No', headerClassName: 'header-text-styles super-app-header-sticky-cell', cellClassName: 'table-cell-styles super-app-sticky-cell',
  },
  {
    field: 'SalespersonName', headerName: 'Salesperson Name', headerClassName: 'header-text-styles', cellClassName: 'table-cell-styles',
  },
  {
    field: 'Customers', headerName: 'Customers', headerClassName: 'header-text-styles', cellClassName: 'table-cell-styles',
  },
  {
    field: 'CheckIns', headerName: 'CheckIns', headerClassName: 'header-text-styles', cellClassName: 'table-cell-styles',
  },
  {
    field: 'NumberofOrders', headerName: 'Number of Orders', headerClassName: 'header-text-styles', cellClassName: 'table-cell-styles',
  },
  {
    field: 'TotalSKU', headerName: 'Total SKU', headerClassName: 'header-text-styles', cellClassName: 'table-cell-styles',
  },
  {
    field: 'Invoices', headerName: 'Invoices', headerClassName: 'header-text-styles', cellClassName: 'table-cell-styles',
  },
  {
    field: 'OrderValue', headerName: 'Order Value', headerClassName: 'header-text-styles', cellClassName: 'table-cell-styles',
  },
  {
    field: 'PaymentsCollectedbyUPI', headerName: 'Payments Collected by UPI', headerClassName: 'header-text-styles', cellClassName: 'table-cell-styles',
  },
  {
    field: 'PaymentscollectedbyCash', headerName: 'Payments collected by Cash', headerClassName: 'header-text-styles', cellClassName: 'table-cell-styles',
  },
  {
    field: 'PaymentsCollectedbyCheque', headerName: 'Payments Collected by Cheque', headerClassName: 'header-text-styles', cellClassName: 'table-cell-styles',
  },
  {
    field: 'TotalPaymentsCollected', headerName: 'Total Payments Collected', headerClassName: 'header-text-styles', cellClassName: 'table-cell-styles',
  },
];

const rows = [
  { id: 1, SalespersonName: 'Latif Khan', Customers: 2, CheckIns: 4, NumberofOrders: 4, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 2, SalespersonName: 'Sales Operator-1', Customers: 2, CheckIns: 0, NumberofOrders: 3, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 3, SalespersonName: 'Thor', Customers: 2, CheckIns: 1, NumberofOrders: 2, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 4, SalespersonName: 'S-Sales', Customers: 1, CheckIns: 2, NumberofOrders: 1, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  { id: 5, SalespersonName: 'Sales Manager-1', Customers: 1, CheckIns: 2, NumberofOrders: 6, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 6, SalespersonName: 'Sales Demo', Customers: 2, CheckIns: 4, NumberofOrders: 8, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 7, SalespersonName: 'Latif Khan', Customers: 2, CheckIns: 4, NumberofOrders: 4, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 8, SalespersonName: 'Sales Operator-1', Customers: 2, CheckIns: 0, NumberofOrders: 3, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 9, SalespersonName: 'Thor', Customers: 2, CheckIns: 1, NumberofOrders: 2, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
  // { id: 10, SalespersonName: 'S-Sales', Customers: 1, CheckIns: 2, NumberofOrders: 1, TotalSKU: 3, Invoices: 0, OrderValue: '₹21,669.60', PaymentsCollectedbyUPI: 0.00, PaymentscollectedbyCash: 0.00, PaymentsCollectedbyCheque: 0.00, TotalPaymentsCollected: '-' },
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
  reportType?: ReportType;
  setSelectedId?: React.Dispatch<React.SetStateAction<string>>;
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
  reportType,
  setSelectedId,
}) => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  // const columns = useReactTableCell(
  //   columnConfig,
  //   setSortBy,
  //   sortDirection,
  //   setSortDirection,
  //   SHARED_SVGS.SortIcon,
  //   ''
  // );

  console.log(reportsData, 'data from backend');

  const checkInStatusMap: Record<string, { text: string; color: string }> = {
    correct: { text: 'Valid', color: '#2ABB7F' },
    incorrect: { text: 'Invalid', color: '#DD360C' },
    unavailable: { text: 'New Location', color: '#8C3CFF' },
  };

  const getTableData = (data: any[]) => {
    return data?.map((item, index) => ({
      sNo: item?.isFooter ? '' : startRecord + index,
      checkInStatus:
        (
          <span
            style={{
              color: checkInStatusMap[item?.checkinStatus]?.color,
            }}
          >
            {checkInStatusMap[item?.checkinStatus]?.text}
          </span>
        ) ?? '-',
      checkInTime: item?.isFooter
        ? ''
        : moment(item?.checkInDate).format('hh:mm A') ?? '-',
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
            color={colors.vividSkyBlue.color}
            textWithHyperLink={!item?.isFooter && true}
            onClickAction={() => {
              setSelectedId &&
                setSelectedId(item?.customerId || item?.inviteid);
            }}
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
            cursor: 'pointer',
          }}
          onClick={() => {
            setSelectedId && setSelectedId(item?.productvariantid);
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
      orders:
        reportType === ReportType.CUSTOMER_PERFORMANCE_REPORT ? (
          <TexWithTruncate
            textWithHyperLink={false}
            onClickAction={() => {
              index - 1 !== reportsData.length &&
                navigate(
                  `${PRINCIPAL_COMMERCE_APP_ROUTES?.ORDER_REPORTS}?customer=${item?.customerId}`
                );
            }}
            title={item?.totalOrders ?? '0'}
            truncateValue={20}
          />
        ) : (
          item?.totalOrders ?? item?.totalorders ?? '0'
        ),
      orderAmt: getFormattedAmount(Number(item?.totalvalue) / 100),
      orderNumber: item?.refordernumber ?? item?.orderNumber ?? '-',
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
        typeof item?.name === 'string' ? (
          <TexWithTruncate
            title={item?.name}
            truncateValue={20}
            textWithHyperLink={!item?.isFooter && true}
            color={colors.vividSkyBlue.color}
            onClickAction={() => {
              index - 1 !== reportsData.length &&
                navigate(
                  `${ALL_ROUTES.SALES_TEAM_ACTIVITY_MEMBER_DETAILS.path}?id=${item.salesTeamMemberId}&name=${item.salesPersonsName}`
                );

              // fetchTeamMember && fetchTeamMember(item?.salesTeamMemberId ?? '');
              // setOpenTeamDetailsDrawer && setOpenTeamDetailsDrawer(true);
            }}
          />
        ) : (
          item?.salesPersonsName ?? '-'
        ),
      customers:
        reportType === ReportType.SALES_LEADERBOARD_REPORT
          ? // <TexWithTruncate
          //   textWithHyperLink={!item?.isFooter && true}
          //   onClickAction={() => {
          //     index - 1 !== reportsData.length &&
          //       navigate(
          //         `${PRINCIPAL_COMMERCE_APP_ROUTES?.CUSTOMER_PERFORMACE_REPORTS}?salesTeamMemberId=${item?.salesTeamMemberId}`
          //       );
          //     dispatch(
          //       updateAppliedFiltersByScreenAndValue({
          //         screen: SiftScreenEnum?.CUSTOMER_PERFORMANCE_REPORTS,
          //         value: { salesTeamMemberId: [item?.salesTeamMemberId] },
          //       })
          //     );
          //   }}
          //   title={item?.customers ?? '0'}
          //   truncateValue={20}
          // />
          item?.customers
          : item?.totalInvoices ?? '-',
      checkIns:
        reportType === ReportType.SALES_LEADERBOARD_REPORT && false ? (
          <TexWithTruncate
            textWithHyperLink={!item?.isFooter && true}
            onClickAction={() => {
              index - 1 !== reportsData.length &&
                navigate(
                  `${PRINCIPAL_COMMERCE_APP_ROUTES?.SALES_TEAM_CHECKIN_REPORTS}?teamMemberIds=${item?.salesTeamMemberId}`
                );
              dispatch(
                updateAppliedFiltersByScreenAndValue({
                  screen: SiftScreenEnum?.SALES_TEAM_CHECKINS_REPORT,
                  value: { teamMemberIds: [item?.salesTeamMemberId] },
                })
              );
            }}
            title={item?.checkins ?? '0'}
            truncateValue={20}
          />
        ) : (
          item?.checkins ?? '-'
        ),
      numberOfOrders: item?.noOfOrders ?? '-',
      totalSKU: item?.totalSku ?? '-',
      orderValue:
        typeof item?.totalValue === 'string' || item?.orderValue === 'string'
          ? getFormattedAmount(
            Number(item?.orderValue ?? item?.totalValue) / 100
          )
          : (item?.orderValue || item?.totalValue) ?? '-',
      invoiceOrderValue:
        typeof item?.orderValue === 'string'
          ? getFormattedAmount(Number(item?.orderValue) / 100)
          : item?.orderValue ?? '-',
      invoices: item?.totalInvoices ?? '-',
      paymentCollectedValue: item?.paymentCollected ?? '-',

      checkinTotalPaymentsCollected: item?.payments
        ? typeof item?.payments === 'string'
          ? item?.payments
          : item?.payments
        : '-',
      checkinPaymentCollectedValue: item?.paymentCollected
        ? typeof item?.paymentCollected === 'string'
          ? getFormattedAmount(Number(item?.paymentCollected) / 100)
          : item?.paymentCollected
        : 0,
      checkinPaymentsCollectedByUPI: item?.paymentCollectedByUpi
        ? typeof item?.paymentCollectedByUpi === 'string'
          ? getFormattedAmount(Number(item?.paymentCollectedByUpi) / 100)
          : item?.paymentCollectedByUpi
        : 0,
      checkinPaymentsCollectedByCash: item?.paymentCollectedByCash
        ? typeof item?.paymentCollectedByCash === 'string'
          ? getFormattedAmount(Number(item?.paymentCollectedByCash) / 100)
          : item?.paymentCollectedByCash
        : 0,
      checkinPaymentsCollectedByCheque: item?.paymentCollectedByCheque
        ? typeof item?.paymentCollectedByCheque === 'string'
          ? getFormattedAmount(Number(item?.paymentCollectedByCheque) / 100)
          : item?.paymentCollectedByCheque
        : 0,

      totalPaymentsCollected: item?.payments
        ? typeof item?.payments === 'string'
          ? item?.payments
          : item?.payments
        : '-',
      paymentsCollectedByUPI: item?.paymentCollectedByUpi
        ? typeof item?.paymentCollectedByUpi === 'string'
          ? Number(item?.paymentCollectedByUpi) !== 0
            ? getFormattedAmount(Number(item?.paymentCollectedByUpi) / 100)
            : getFormattedAmount(0)
          : item?.paymentCollectedByUpi
        : '-',
      paymentsCollectedByCash: item?.paymentCollectedByCash
        ? typeof item?.paymentCollectedByUpi === 'string'
          ? Number(item?.paymentCollectedByUpi) !== 0
            ? getFormattedAmount(Number(item?.paymentCollectedByCash) / 100)
            : getFormattedAmount(0)
          : item?.paymentCollectedByCash
        : '-',
      paymentsCollectedByCheque: item?.paymentCollectedByCheque
        ? typeof item?.paymentCollectedByCheque === 'string'
          ? Number(item?.paymentCollectedByUpi) !== 0
            ? getFormattedAmount(Number(item?.paymentCollectedByCheque) / 100)
            : getFormattedAmount(0)
          : item?.paymentCollectedByCheque
        : '-',
      noOfOrders:
        reportType &&
          [
            ReportType.CUSTOMER_PERFORMANCE_REPORT,
            ReportType.PRODUCT_PERFORMANCE_REPORT,
          ].includes(reportType) ? (
          <TexWithTruncate
            textWithHyperLink={!item?.isFooter && true}
            onClickAction={() => {
              if (
                reportType === ReportType.CUSTOMER_PERFORMANCE_REPORT &&
                item?.customerId
              ) {
                index - 1 !== reportsData.length &&
                  navigate(
                    `${PRINCIPAL_COMMERCE_APP_ROUTES?.ORDER_REPORTS}?customer=${item?.customerId}`
                  );
                dispatch(
                  updateAppliedFiltersByScreenAndValue({
                    screen: SiftScreenEnum?.ORDER_DETAILS_REPORT,
                    value: { customer: [item?.customerId] },
                  })
                );
              } else if (
                reportType === ReportType.PRODUCT_PERFORMANCE_REPORT &&
                item?.productvariantid
              ) {
                navigate(
                  `${PRINCIPAL_COMMERCE_APP_ROUTES?.ORDER_REPORTS}?productVariantIds=${item?.productvariantid}`
                );
                dispatch(
                  updateAppliedFiltersByScreenAndValue({
                    screen: SiftScreenEnum?.ORDER_DETAILS_REPORT,
                    value: { productVariantIds: [item?.productvariantid] },
                  })
                );
              } else if (
                reportType === ReportType.SALES_LEADERBOARD_REPORT &&
                (item?.salesTeamMemberId || item?.id)
              ) {
                navigate(
                  `${PRINCIPAL_COMMERCE_APP_ROUTES?.ORDER_REPORTS
                  }?salesTeamMemberIds=${item?.salesTeamMemberId || item?.id}`
                );
                dispatch(
                  updateAppliedFiltersByScreenAndValue({
                    screen: SiftScreenEnum?.ORDER_DETAILS_REPORT,
                    value: {
                      salesTeamMemberIds: [item?.salesTeamMemberId || item?.id],
                    },
                  })
                );
              }
            }}
            title={item?.totalOrders ?? item?.noOfOrders ?? '-'}
            truncateValue={20}
          />
        ) : (
          item?.totalOrders ?? item?.noOfOrders ?? '-'
        ),
      noOfInvoices:
        reportType === ReportType.CUSTOMER_PERFORMANCE_REPORT ? (
          <TexWithTruncate
            textWithHyperLink={!item?.isFooter && true}
            onClickAction={() => {
              index - 1 !== reportsData.length &&
                navigate(
                  `${PRINCIPAL_COMMERCE_APP_ROUTES?.INVOICE_REPORTS}?customer=${item?.customerId}`
                );
              dispatch(
                updateAppliedFiltersByScreenAndValue({
                  screen: SiftScreenEnum?.INVOICE_REPORTS,
                  value: { customer: [item?.customerId] },
                })
              );
            }}
            title={item?.totalInvoices ?? '0'}
            truncateValue={20}
          />
        ) : (
          item?.totalInvoices ?? '-'
        ),
      invoicesValue: item?.totalInvoicesValue
        ? typeof item?.totalInvoicesValue === 'string'
          ? getFormattedAmount(Number(item?.totalInvoicesValue ?? 0) / 100)
          : item?.totalInvoicesValue
        : '-',
      totalPendingInvoices:
        reportType === ReportType.CUSTOMER_PERFORMANCE_REPORT ? (
          <TexWithTruncate
            textWithHyperLink={!item?.isFooter && true}
            onClickAction={() => {
              index - 1 !== reportsData.length &&
                navigate(
                  `${PRINCIPAL_COMMERCE_APP_ROUTES?.INVOICE_REPORTS}?customer=${item?.customerId}&invoiceStatus=P&invoiceStatus=PP`
                );
              dispatch(
                updateAppliedFiltersByScreenAndValue({
                  screen: SiftScreenEnum?.INVOICE_REPORTS,
                  value: {
                    customer: [item?.customerId],
                    invoiceStatus: ['P', 'PP'],
                  },
                })
              );
            }}
            title={item?.totalPendingInvoices ?? '0'}
            truncateValue={20}
          />
        ) : (
          item?.totalPendingInvoices ?? '-'
        ),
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
        item?.invoiceStatus && !_.isEmpty(item?.invoiceStatus) ? (
          <InvoiceStatusTags invoiceStatus={item?.invoiceStatus} />
        ) : _.isEmpty(item?.invoiceStatus) ? (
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
        typeof item?.transactionValue === 'string' ||
          typeof item?.transactionValue === 'number'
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

  // // Separate the last row from the main rows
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

    <Box className="report_main_table">
      <Box className='top_sec' sx={{ flex: 1 }}>
        <DataGrid
          rows={mainRows}
          columns={columns}
          // columns={columns.map((column, index) => ({
          //   ...column,
          //   // Apply sticky to the first column only, adjust based on your needs
          //   headerClassName: index === 0 ? 'sticky-column' : '',
          //   cellClassName: index === 0 ? 'sticky-column' : '',
          // }))}
          getRowClassName={getRowClass}
          rowHeight={46}
          // initialState={{
          //   pagination: {
          //     paginationModel: {
          //       pageSize: 10,
          //     },
          //   },
          // }}
          // pageSizeOptions={[20]}
          sx={{
            '& .MuiDataGrid-columnHeaders': {
              fontWeight: 'bold',
            },
            '& .MuiDataGrid-footerContainer': {
              display: 'none', // Hide default footer pagination
            },
            '& .MuiDataGrid-row': {
              borderBottom: 'none', // Ensures no row bottom border
              '--rowBorderColor': 'transparent', // Sets custom property to transparent
            },
            '& .MuiDataGrid-cell': {
              '&:nth-of-type(2)': {
                paddingLeft: '20px', // Adds left padding to the first column cells
              },
            },
            '& .sticky-column': {
              position: 'sticky',
              left: 0,
              background: 'white',
              zIndex: 1,
            },
          }}
        />
      </Box>
      {/* Sticky Footer */}
      <Box className="sticky-footer">
        {columns.map((column) => (
          <div key={column.field} className='footer_last_row'>
            {lastRow[column.field]}
          </div>
        ))}
      </Box>
    </Box>

  );
};

export default ReportList;
