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
  Tooltip,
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
import {
  InvoiceStatusTags,
  OrderStatusTags,
  PaymentStatusTags,
} from '@zonofi/commerce-common';
import _ from 'lodash';
import { useNavigate } from 'react-router-dom';
import { ReportType } from '../../model';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import './styles.scss';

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
  handleNavigate?: (
    id: number,
    customerId?: string,
    importSource?: string
  ) => void;
  isLastColumnFixed?: boolean;
}

export const getReportTag = (tag: string, theme: Theme) => {
  let tagName = '-';
  if (tag === 'Morning' || tag === 'Evening') {
    tagName = tag;
  }
  if (tagName === '-') {
    return '-';
  }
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
  handleNavigate,
  isLastColumnFixed = true,
}) => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    ''
  );

  console.log(reportsData, 'data from backend');

  const checkInStatusMap: Record<string, { text: string; color: string }> = {
    correct: { text: 'Valid', color: '#2ABB7F' },
    incorrect: { text: 'Invalid', color: '#DD360C' },
    unavailable: { text: 'New Location', color: '#8C3CFF' },
  };

  const getStatus = (status: string) => {
    switch (status?.toUpperCase()) {
      case 'SUBMITTEDBYCUSTOMER':
        return 'SUBMITTED';
      case 'APPROVED':
        return 'APPROVED BY CFA';
      case 'WaitingForCNF':
        return 'WAITING FOR CNF';
      default:
        return status;
    }
  };

  const getMapLink = (lat: string, long: string) => {
    return `https://www.google.com/maps/search/?api=1&query=${lat},${long}`;
  };
  const getTableData = (data: any[]) => {
    return data?.map((item, index) => ({
      sNo: item?.isFooter ? '' : startRecord + index,
      refOrderNumber: (
        <TexWithTruncate
          title={
            !_.isEmpty(item?.refordernumbers) ? item?.refordernumbers : '-'
          }
          truncateValue={25}
        />
      ),
      checkInStatus: (
        <span>{checkInStatusMap[item?.checkinStatus]?.text ?? '-'}</span>
      ),
      checkInTime: item?.isFooter
        ? ''
        : (moment(item?.checkInDate).format('hh:mm A') ?? '-'),
      orderStatus: item?.isFooter ? null : (
        <OrderStatusTags orderStatus={getStatus(item.status)} inList={true} />
      ),
      teamMemberNames: (item?.salesTeamMemberNames ?? []).join(', '),
      customerName: item?.isFooter ? (
        item?.customerName
      ) : (
        <div
          className="customer-cell"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '2px',
          }}
        >
          <span
            className="customer-cell-firm-name primary-font-regular"
            style={{
              ...(!item?.isFooter
                ? {
                    color: '#32A7E8',
                    textDecoration: 'underline',
                    cursor: 'pointer',
                  }
                : {}),
            }}
            onClick={() => {
              setSelectedId &&
                setSelectedId(item?.customerId || item?.inviteid);
            }}
          >
            {item?.customerfirmname ??
              item?.customerFirmName ??
              item?.companyName ??
              '-'}
          </span>
          <span
            className="customer-cell-name primary-font-regular"
            style={{
              fontSize: '12px',
              color: '#8c8c8c',
            }}
          >
            {item?.customername ?? item?.customerName ?? '-'}
          </span>
        </div>
      ),
      customerNameWithAvatar: (
        <div className="customer-details-cell">
          <ZoAvatar
            title={
              typeof item?.customerFirmName === 'string'
                ? item?.customerFirmName
                : 'Default Title'
            }
            shape="round"
            variant={AvatarSizeVariants.LARGE}
          />
          <div className="customer-details-cell-data">
            <span className="primary-font-regular customer-details-cell-data-heading">
              {item?.customerFirmName ?? '-'}
            </span>
            <div className="customer-details-cell-data-subheading">
              <span className="primary-font-regular">
                {item?.customerName ?? '-'}
              </span>
              <span className="pointer">•</span>
              <span className="primary-font-regular">
                {item?.mobileNumber || '+XXXXX XXXXX'}
              </span>
            </div>
          </div>
        </div>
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
          <Tooltip title={item?.sku}>{item?.sku?.toString()}</Tooltip>
        </div>
      ),
      productTitle: (
        <span className="primary-font-regular">{item?.productname}</span>
      ),
      orderDate:
        item?.date && !_.isEmpty(item?.date)
          ? moment(item?.date).format('Do MMM, YYYY')
          : item?.orderdate,
      // clockIns: item?.isFooter
      //   ? ''
      //   : item?.clockInTime
      //     ? moment(item?.clockInTime).format('Do MMM YYYY, hh:mm A')
      //     : '-',
      clockIns: item?.isFooter ? (
        ''
      ) : item?.clockInTime ? (
        <>
          {moment(item?.clockInTime).format('Do MMM YYYY')}
          <br />
          <span style={{ fontSize: '14px' }}>
            {moment(item?.clockInTime).format('hh:mm A')}
          </span>
        </>
      ) : (
        '-'
      ),

      clockOuts: item?.isFooter ? (
        ''
      ) : item?.clockOutTime ? (
        <>
          {moment(item?.clockOutTime).format('Do MMM YYYY')}
          <br />
          <span style={{ fontSize: '14px' }}>
            {moment(item?.clockOutTime).format('hh:mm A')}
          </span>
        </>
      ) : (
        '-'
      ),
      clockInLocation: item?.isFooter ? (
        ''
      ) : item?.clockInLocationLat && item?.clockInLocationLng ? (
        <a
          href={getMapLink(item?.clockInLocationLat, item?.clockInLocationLng)}
          rel="noopener noreferrer"
          target="_blank"
          style={{
            color: '#32A7E8',
            textDecoration: 'underline',
            cursor: 'pointer',
          }}
        >
          {item?.clockInLocationLat},{item?.clockInLocationLng}
        </a>
      ) : (
        ''
      ),
      clockOutLocation: item?.isFooter ? (
        ''
      ) : item?.clockOutLocationLat && item?.clockOutLocationLng ? (
        <a
          href={getMapLink(
            item?.clockOutLocationLat,
            item?.clockOutLocationLong
          )}
          style={{
            color: '#32A7E8',
            textDecoration: 'underline',
            cursor: 'pointer',
          }}
          rel="noopener noreferrer"
          target="_blank"
        >
          {item?.clockOutLocationLat},{item?.clockOutLocationLng}
        </a>
      ) : (
        ''
      ),
      noOfClockIns: item?.isFooter ? (
        ''
      ) : item?.clockInTime ? (
        <>
          {moment(item?.clockInTime).format('Do MMM YYYY')}
          <br />
          <span style={{ fontSize: '14px' }}>
            {moment(item?.clockInTime).format('hh:mm A')}
          </span>
        </>
      ) : (
        '-'
      ),

      noOfClockOuts: item?.isFooter ? (
        ''
      ) : item?.clockInTime ? (
        <>
          {moment(item?.clockInTime).format('Do MMM YYYY')}
          <br />
          <span style={{ fontSize: '14px' }}>
            {moment(item?.clockInTime).format('hh:mm A')}
          </span>
        </>
      ) : (
        '-'
      ),

      orderQty: item?.totalqty,
      orders:
        reportType === ReportType.CUSTOMER_PERFORMANCE_REPORT ? (
          <TexWithTruncate
            textWithHyperLink={false}
            onClickAction={() => {
              index - 1 !== reportsData.length &&
                navigate(
                  `${PRINCIPAL_COMMERCE_APP_ROUTES?.ORDER_REPORTS}?customers=${item?.customerId}`
                );
            }}
            title={item?.totalOrders ?? '0'}
            truncateValue={20}
          />
        ) : (
          (item?.totalOrders ?? item?.totalorders ?? '0')
        ),
      orderAmt: getFormattedAmount(Number(item?.totalvalue)),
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
      totalSku: item?.isFooter
        ? item?.skucount
        : item?.skucount
          ? Math.trunc(item?.skucount)
          : '-',
      totalOrderValue: item?.netordervalue
        ? typeof item?.netordervalue === 'string'
          ? getFormattedAmount(Number(item?.netordervalue))
          : (item?.netordervalue ?? '-')
        : typeof item?.totalOrderValue === 'string'
          ? getFormattedAmount(Number(item?.totalOrderValue))
          : (item?.totalOrderValue ?? '-'),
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
          <TexWithTruncate
            title={item?.salesPersonsName?.toString()}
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
        ),
      customers:
        // eslint-disable-next-line no-constant-condition
        (reportType === ReportType.SALES_LEADERBOARD_REPORT ||
          reportType === ReportType.SALES_CLOCKIN_REPORT) &&
        false ? (
          <TexWithTruncate
            textWithHyperLink={!item?.isFooter && true}
            onClickAction={() => {
              index - 1 !== reportsData.length &&
                navigate(
                  `${PRINCIPAL_COMMERCE_APP_ROUTES?.CUSTOMER_PERFORMACE_REPORTS}?salesTeamMemberId=${item?.salesTeamMemberId}`
                );
              dispatch(
                updateAppliedFiltersByScreenAndValue({
                  screen: SiftScreenEnum?.CUSTOMER_PERFORMANCE_REPORTS,
                  value: { salesTeamMemberId: [item?.salesTeamMemberId] },
                })
              );
            }}
            title={item?.customers ?? '0'}
            truncateValue={20}
          />
        ) : (
          (item?.customers ?? '-')
        ),
      salesLeaderBoardDate: item?.date
        ? moment(item.date).format('Do MMM YYYY')
        : '-',
      checkIns:
        reportType === ReportType.SALES_LEADERBOARD_REPORT ||
        reportType === ReportType.SALES_CLOCKIN_REPORT ? (
          <TexWithTruncate
            textWithHyperLink={!item?.isFooter && true}
            onClickAction={() => {
              index - 1 !== reportsData.length &&
                navigate(
                  `${PRINCIPAL_COMMERCE_APP_ROUTES?.SALES_TEAM_CHECKIN_REPORTS}?salesTeamMembers=${item?.salesTeamMemberId}`
                );
              dispatch(
                updateAppliedFiltersByScreenAndValue({
                  screen: SiftScreenEnum?.SALES_TEAM_CHECKINS_REPORT,
                  value: { salesTeamMembers: [item?.salesTeamMemberId] },
                })
              );
            }}
            title={item?.checkins ?? '0'}
            truncateValue={20}
          />
        ) : (
          (item?.checkins ?? '-')
        ),
      numberOfOrders: item?.noOfOrders ?? '-',
      totalSKU: item?.totalSku ?? '-',
      orderValue: item?.isFooter
        ? item?.totalValue
        : typeof item?.totalValue === 'string' ||
            item?.orderValue === 'string' ||
            item?.totalvalue === 'string'
          ? getFormattedAmount(
              Number(item?.orderValue || item?.totalValue || item?.totalvalue)
            )
          : (getFormattedAmount(
              Number(item?.orderValue || item?.totalValue || item?.totalvalue)
            ) ?? '-'),
      // invoiceOrderValue:
      //   typeof item?.orderValue === 'string'
      //     ? getFormattedAmount(Number(item?.orderValue))
      //     : item?.orderValue ?? '-',
      // invoices: item?.totalInvoices ?? '-',
      paymentCollectedValue: item?.paymentCollected ?? '-',

      checkinTotalPaymentsCollected: item?.payments
        ? typeof item?.payments === 'string'
          ? item?.payments
          : item?.payments
        : '-',
      checkinPaymentCollectedValue: item?.paymentCollected
        ? typeof item?.paymentCollected === 'string'
          ? getFormattedAmount(Number(item?.paymentCollected), true)
          : item?.paymentCollected
        : 0,
      checkinPaymentsCollectedByUPI: item?.paymentCollectedByUpi
        ? typeof item?.paymentCollectedByUpi === 'string'
          ? getFormattedAmount(Number(item?.paymentCollectedByUpi), true)
          : item?.paymentCollectedByUpi
        : 0,
      checkinPaymentsCollectedByCash: item?.paymentCollectedByCash
        ? typeof item?.paymentCollectedByCash === 'string'
          ? getFormattedAmount(Number(item?.paymentCollectedByCash), true)
          : item?.paymentCollectedByCash
        : 0,
      checkinPaymentsCollectedByCheque: item?.paymentCollectedByCheque
        ? typeof item?.paymentCollectedByCheque === 'string'
          ? getFormattedAmount(Number(item?.paymentCollectedByCheque), true)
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
            ? getFormattedAmount(Number(item?.paymentCollectedByUpi), true)
            : getFormattedAmount(0)
          : item?.paymentCollectedByUpi
        : '-',
      paymentsCollectedByCash: item?.paymentCollectedByCash
        ? typeof item?.paymentCollectedByCash === 'string'
          ? Number(item?.paymentCollectedByCash) !== 0
            ? getFormattedAmount(Number(item?.paymentCollectedByCash), true)
            : getFormattedAmount(0)
          : item?.paymentCollectedByCash
        : '-',
      paymentsCollectedByCheque: item?.paymentCollectedByCheque
        ? typeof item?.paymentCollectedByCheque === 'string'
          ? Number(item?.paymentCollectedByCheque) !== 0
            ? getFormattedAmount(Number(item?.paymentCollectedByCheque), true)
            : getFormattedAmount(0)
          : item?.paymentCollectedByCheque
        : '-',
      noOfOrders:
        reportType &&
        [
          ReportType.CUSTOMER_PERFORMANCE_REPORT,
          ReportType.PRODUCT_PERFORMANCE_REPORT,
          ReportType.SALES_TEAM_CHECKINS_REPORT,
          ReportType.SALES_LEADERBOARD_REPORT,
          ReportType.SALES_CLOCKIN_REPORT,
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
                    `${PRINCIPAL_COMMERCE_APP_ROUTES?.ORDER_REPORTS}?customers=${item?.customerId}`
                  );
                dispatch(
                  updateAppliedFiltersByScreenAndValue({
                    screen: SiftScreenEnum?.ORDER_DETAILS_REPORT,
                    value: { customers: [item?.customerId] },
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
                reportType ===
                  (ReportType.SALES_LEADERBOARD_REPORT ||
                    ReportType.SALES_CLOCKIN_REPORT) &&
                (item?.salesTeamMemberId || item?.id)
              ) {
                navigate(
                  `${PRINCIPAL_COMMERCE_APP_ROUTES?.ORDER_REPORTS}?salesmen=${
                    item?.salesTeamMemberId || item?.id
                  }`
                );
                dispatch(
                  updateAppliedFiltersByScreenAndValue({
                    screen: SiftScreenEnum?.ORDER_DETAILS_REPORT,
                    value: {
                      salesmen: [item?.salesTeamMemberId || item?.id],
                    },
                  })
                );
              } else if (reportType === ReportType.SALES_TEAM_CHECKINS_REPORT) {
                navigate(
                  `${PRINCIPAL_COMMERCE_APP_ROUTES?.ORDER_REPORTS}?checkinIds=${item?.checkinIds}`
                );
                dispatch(
                  updateAppliedFiltersByScreenAndValue({
                    screen: SiftScreenEnum?.ORDER_DETAILS_REPORT,
                    value: {
                      checkinIds: [item?.checkinIds],
                    },
                  })
                );
              }
            }}
            title={item?.totalOrders ?? item?.noOfOrders ?? '-'}
            truncateValue={20}
          />
        ) : (
          (item?.totalOrders ?? item?.noOfOrders ?? item?.totalorders ?? '-')
        ),
      noOfInvoices:
        reportType === ReportType.CUSTOMER_PERFORMANCE_REPORT ? (
          <TexWithTruncate
            textWithHyperLink={!item?.isFooter && true}
            onClickAction={() => {
              index - 1 !== reportsData.length &&
                navigate(
                  `${PRINCIPAL_COMMERCE_APP_ROUTES?.INVOICE_REPORTS}?customers=${item?.customerId}`
                );
              dispatch(
                updateAppliedFiltersByScreenAndValue({
                  screen: SiftScreenEnum?.INVOICE_REPORTS,
                  value: { customers: [item?.customerId] },
                })
              );
            }}
            title={item?.totalInvoices ?? '0'}
            truncateValue={20}
          />
        ) : (
          (item?.totalInvoices ?? '-')
        ),
      invoicesValue: item?.totalInvoicesValue
        ? typeof item?.totalInvoicesValue === 'string'
          ? getFormattedAmount(Number(item?.totalInvoicesValue ?? 0), true)
          : item?.totalInvoicesValue
        : '-',
      totalPendingInvoices:
        reportType === ReportType.CUSTOMER_PERFORMANCE_REPORT ? (
          <TexWithTruncate
            textWithHyperLink={!item?.isFooter && true}
            onClickAction={() => {
              index - 1 !== reportsData.length &&
                navigate(
                  `${PRINCIPAL_COMMERCE_APP_ROUTES?.INVOICE_REPORTS}?customers=${item?.customerId}&invoiceStatus=P&invoiceStatus=PP`
                );
              dispatch(
                updateAppliedFiltersByScreenAndValue({
                  screen: SiftScreenEnum?.INVOICE_REPORTS,
                  value: {
                    customers: [item?.customerId],
                    invoiceStatus: ['P', 'PP'],
                  },
                })
              );
            }}
            title={item?.totalPendingInvoices ?? '0'}
            truncateValue={20}
          />
        ) : (
          (item?.totalPendingInvoices ?? '-')
        ),
      pendingInvoicesValue:
        typeof item?.totalPendingInvoicesValue === 'string'
          ? getFormattedAmount(
              Number(item?.totalPendingInvoicesValue ?? 0),
              true
            )
          : item?.totalPendingInvoicesValue,
      creditLimit: item?.creditLimit ?? '',
      totalOutstanding: item?.totalOutstandingAmount
        ? typeof item?.totalOutstandingAmount === 'string'
          ? getFormattedAmount(Number(item?.totalOutstandingAmount ?? 0), true)
          : item?.totalOutstandingAmount
        : '-',
      totalOutstandingAmount: item?.outstandingAmount
        ? typeof item?.outstandingAmount === 'string'
          ? getFormattedAmount(Number(item?.outstandingAmount ?? 0), true)
          : item?.outstandingAmount
        : '-',
      outstandingAmount:
        getFormattedAmount(Number(item?.outstandingAmount), true) ?? '-',
      state: item?.state ?? '-',
      district: item?.district ?? '-',
      pincode: item?.pincode ?? '-',
      sku: item?.sku,
      productName: item?.productname,
      category: item?.Category,
      division: item?.Division ?? '-',
      totalQty: item?.quantity,
      avgOrderValue:
        typeof item?.averageOrderValue === 'string'
          ? getFormattedAmount(Number(item?.averageOrderValue ?? 0))
          : (item?.averageOrderValue ?? '-'),
      avgItemsPerOrder: item?.averageItemsPerOrder ?? '-',
      totalInvoiceValue:
        typeof item?.totalInvoiceValue === 'string'
          ? getFormattedAmount(Number(item?.totalInvoiceValue ?? 0), true)
          : (item?.totalInvoiceValue ?? 0),
      avgInvoiceValue:
        typeof item?.averageInvoiceValue === 'string'
          ? getFormattedAmount(Number(item?.averageInvoiceValue ?? 0), true)
          : (item?.averageInvoiceValue ?? 0),
      noOfSkus: item?.noOfSkus ?? '-',
      dispatchDate: item?.dispatchDate ?? '-',
      avgSellingPrice: item?.asp
        ? typeof item?.asp === 'string'
          ? getFormattedAmount(
              !isNaN(Number(item?.asp)) ? Number(item?.asp) : 0
            )
          : item?.asp
        : '-',
      totalOrders: item?.totalOrders,
      totalPayments: item?.totalPayments ?? '-',
      totalPaymentsValue: item?.totalPaymentValue
        ? getFormattedAmount(Number(item?.totalPaymentValue ?? ''), true)
        : '-',
      noOrdersSince: item?.daysSinceLastOrder
        ? `${item?.daysSinceLastOrder} days`
        : '-',
      totalValue: item?.totalValue
        ? typeof item?.totalValue === 'string'
          ? getFormattedAmount(
              !isNaN(Number(item?.totalValue)) ? Number(item?.totalValue) : 0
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
              Number(item?.invoiceValue || item?.totalValue),
              true
            )
          : (item?.invoiceValue ?? item?.totalValue ?? '-'),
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
        ? getFormattedAmount(Number(item?.amountPaid), true)
        : '-',
      checkInDate:
        item?.checkInDate && typeof item?.checkInDate === 'string'
          ? moment(item?.checkInDate).format('Do MMM, YYYY')
          : (item?.checkInDate ?? '-'),
      checkOutDate:
        item?.checkOutDate && typeof item?.checkOutDate === 'string'
          ? moment(item?.checkOutDate).format('Do MMM, YYYY')
          : (item?.checkOutDate ?? '-'),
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
          (item?.referenceNumber ?? '-')
        ),
      bankTransactionID: item?.bankTransactionId ?? '-',
      paymentMode: item?.paymentMode ?? '-',
      transactionType: item?.transactionType ?? '-',
      transactionValue:
        typeof item?.transactionValue === 'string' ||
        typeof item?.transactionValue === 'number'
          ? getFormattedAmount(
              !isNaN(Number(item?.transactionValue))
                ? Number(item?.transactionValue)
                : 0,
              true
            )
          : (item?.transactionValue ?? '-'),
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
      salesPersonName: (
        <TexWithTruncate
          title={item?.salesPersonsName?.toString()}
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
      ),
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
  return (
    <AllInclusiveTable
      columns={columns}
      data={getTableData(reportsData ?? [])}
      isLastColumnFixed={isLastColumnFixed}
      wrapperClassName={'fixLastRow reportList-data-table'}
    />
  );
};

export default ReportList;
