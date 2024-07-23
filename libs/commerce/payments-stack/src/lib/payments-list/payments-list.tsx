import React, { useContext, useState } from 'react';

import {
  ThemeContext,
  AllInclusiveTable,
  colors,
  PaymentStatusCode,
  SHARED_SVGS,
} from '@zonofi/shared';
import { SVGS } from '@zonofi/commerce-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { PaymentList, ColumnKey, ColumnConfig } from '@zonofi/seller-rtk-store';
import moment from 'moment';

interface PaymentsListProps {
  paymentsList: PaymentList[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  handleNavigate: (id: string) => void;
}

const getTag = (mainText: string, background: string, color: string) => (
  <div
    style={{
      display: 'flex',
      borderRadius: '3px',
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      height: 17,
      backgroundColor: background,
      borderColor: 'transparent',
      padding: '2px 6px',
    }}
  >
    <span
      style={{
        fontFamily: 'Segoe-UI',
        fontSize: '12px',
        lineHeight: '25px',
        color: color,
      }}
    >
      {mainText}
    </span>
  </div>
);

const getStatusName = (status: string) => {
  switch (status) {
    case PaymentStatusCode.PAID:
      return 'PAID';
    case PaymentStatusCode.Settled:
      return 'SETTLED';
    case PaymentStatusCode.CONFIRMED:
      return 'CONFIRMED';
    default:
      return '';
  }
};

export const getPaymentStatus = (status: string, theme: any) => {
  switch (status) {
    case PaymentStatusCode.CREATED:
      return getTag(
        'Created',
        theme.orderStatusTags.submitted.backgroundColor,
        theme.orderStatusTags.submitted.text
      );
    case PaymentStatusCode.SENT:
      return getTag(
        'SENT',
        theme.orderStatusTags.submitted.backgroundColor,
        theme.orderStatusTags.submitted.text
      );
    case PaymentStatusCode.Cancelled:
      return getTag(
        'CANCELLED',
        theme.orderStatusTags.cancelled.backgroundColor,
        theme.orderStatusTags.cancelled.text
      );
    case PaymentStatusCode.Settlment_Initiated:
      return getTag(
        'Settlment Initiated',
        theme.orderStatusTags.waiting.backgroundColor,
        theme.orderStatusTags.waiting.text
      );
    case PaymentStatusCode.PAID:
    case PaymentStatusCode.Settled:
    case PaymentStatusCode.CONFIRMED:
      return getTag(
        getStatusName(status),
        theme.orderStatusTags.submitted.backgroundColor,
        theme.orderStatusTags.submitted.text
      );
    case PaymentStatusCode.FAILED:
      return getTag(
        'FAILED',
        theme.orderStatusTags.waiting.backgroundColor,
        theme.orderStatusTags.waiting.text
      );
    default:
      return null;
  }
};

export const PaymentsList: React.FC<PaymentsListProps> = ({
  paymentsList,
  columnConfig,
  setSortBy,
  sortDirection,
  setSortDirection,
  handleNavigate,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [toast, setToast] = useState(false);

  React.useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  // getMapOfPaymentsModeCode(item?.paymentMode)
  const getRowCellDataMap = (PaymentsList: PaymentList[]) => {
    return PaymentsList.map((item: PaymentList) => {
      return {
        paymentId: {
          title: item?.paymentRefCode || '<Not Available>',
          image: null,
          isHyperLink: true,
          navigate: () =>
            handleNavigate(
              item?.id
              // item?.paymentRefCode
            ),
        },
        paymentDate: moment(item?.paymentDate).format('Do MMM, YYYY'),
        customerName: {
          companyName: item?.customerName,
          profilePic: '',
          status: '',
          isHyperLink: false,
          onClick: () => {},
          textOverflowLimit: 25,
        },
        typeOfPayment: item?.paymentType ?? '-',
        amount: item?.amountPaid,
        status: getPaymentStatus(item?.status, theme),
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    handleNavigate
  );

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(paymentsList ?? []) ?? []}
      wrapperClassName="fixActionColumn"
      minHeight={'76vh'}
      maxHeight={'76vh'}
    />
  );
};
