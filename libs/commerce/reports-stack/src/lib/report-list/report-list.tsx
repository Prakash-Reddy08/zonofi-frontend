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
import { InvoiceStatusTags } from '@zonofi/commerce-common';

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
  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    ''
  );

  const getTableData = (data: any[]) => {
    return data?.map((item, index) => ({
      sNo: startRecord + index,
      customerName: (
        <TexWithTruncate
          title={
            item?.customerfirmname || item?.customername || item?.customerName || item?.companyName
          }
          truncateValue={20}
        />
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
      orderDate: item?.orderdate
        ? moment(item?.orderdate).format('Do MMM, YYYY')
        : '-',
      orderQty: item?.totalqty,
      orders: item?.totalorders ?? '0',
      orderAmt: getFormattedAmount(Number(item?.totalvalue) / 100),
      orderNumber:
        item?.refordernumber ?? item?.orderNumber ?? '<Not-Available>',
      createdDate: item?.created_at
        ? moment(item?.created_at).format('Do MMM, YYYY')
        : '-',
      cfaName: item?.cfaname ?? '-',
      salesrepName: (
        <TexWithTruncate title={item?.salesteammembername} truncateValue={20} />
      ),
      totalSku: item?.skucount ?? '-',
      totalOrderValue:
        getFormattedAmount(Number(item?.netordervalue) / 100) ?? '-',
      salespersonName: (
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
      ),
      customers: item?.customers ?? '-',
      checkIns: item?.checkins ?? '-',
      numberOfOrders: item?.noOfOrders ?? '-',
      totalSKU: item?.totalSku ?? '-',
      orderValue:
        getFormattedAmount(
          Number(item?.totalValue ?? item?.orderValue) / 1000
        ) ?? '-',
      invoices: item?.totalInvoices ?? '-',
      totalPaymentsCollected: item?.paymentCollected ?? '-',
      paymentsCollectedByUPI: item?.paymentCollectedByUpi ?? '-',
      paymentsCollectedByCash: item?.paymentCollectedByCash ?? '-',
      paymentsCollectedByCheque: item?.paymentCollectedByCheque ?? '-',
      // sNo: '',
      noOfOrders: item?.totalOrders ?? item?.noOfOrders ?? '-',
      // orderValue: '',
      noOfInvoices: item?.totalInvoices ?? '-',
      invoicesValue:
        getFormattedAmount(Number(item?.totalInvoicesValue ?? 0) / 100) ?? '-',
      totalPendingInvoices: item?.totalPendingInvoices ?? '-',
      pendingInvoicesValue:
        getFormattedAmount(
          Number(item?.totalPendingInvoicesValue ?? 0) / 100
        ) ?? '-',
      creditLimit: '',
      totalOutstanding:
        getFormattedAmount(Number(item?.totalOutstandingAmount ?? 0) / 100) ??
        '-',
      state: item?.state ?? '-',
      district: item?.district ?? '-',
      pincode: item?.pincode ?? '-',

      sku: item?.sku,
      productName: item?.productname,
      category: item?.Category,
      division: item?.Division ?? '-',
      totalQty: item?.quantity,
      avgSellingPrice:
        getFormattedAmount(
          (!isNaN(Number(item?.asp)) ? Number(item?.asp) : 0) / 100
        ) ?? '-',
      totalOrders: item?.totalOrders,
      totalValue:
        getFormattedAmount(
          (!isNaN(Number(item?.totalValue)) ? Number(item?.totalValue) : 0) /
            100
        ) ?? '-',
      invoiceNumber: item?.docNumber,
      status: <InvoiceStatusTags invoiceStatus={item?.status} />,
      invoiceDate: item?.invoiceDate
        ? moment(item?.invoiceDate).format('Do MMM, YYYY')
        : '-',
      invoiceValue: item?.totalValue
        ? getFormattedAmount(Number(item?.totalValue) / 100)
        : '-',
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
      checkInDate: item?.checkInDate ?? '-',
      paymentCollectedValue: item?.paymentCollected ?? '-',
    }));
  };

  return (
    <AllInclusiveTable
      columns={columns}
      data={getTableData(reportsData ?? [])}
      // wrapperClassName={'fixActionColumn'}
    />
  );
};

export default ReportList;
