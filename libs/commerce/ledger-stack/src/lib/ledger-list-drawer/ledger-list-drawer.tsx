import { Drawer, IconButton } from '@mui/material';
import { PaymentStatusTags } from '@zonofi/commerce-common';
import { SVGS } from '@zonofi/commerce-design-system';
import { getFormattedAmount } from '@zonofi/common';
import {
  ColumnConfig,
  PaymentList,
  getWorkspaceId,
  useAppSelector,
  useGetCustomerPaymentsMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import moment from 'moment';
import React, { useContext, useEffect, useState } from 'react';
import Icon from 'react-native-easy-icon';

interface CustomerListDrawerProps {
  open: boolean;
  onClose?: () => any;
  headingText: string;
  onSelect: (selectedPayment: PaymentList) => any;
}

export const LedgerListDrawer: React.FC<CustomerListDrawerProps> = ({
  open,
  onClose,
  headingText,
  onSelect,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [searchKey, setSearchKey] = useState('');

  const [paymentsListAPI, paymentsListAPIResponse] =
    useGetCustomerPaymentsMutation();

  const columnConfig: Record<any, ColumnConfig> = {
    paymentId: {
      name: 'Payment ID',
      field: 'textWithImage',
      isHyperlink: true,
    },
    date: {
      name: 'Payment Date',
    },
    customers: {
      name: 'Customer Name',
      field: 'avatarNameStatus',
    },
    paymentType: {
      name: 'Payment Type',
    },
    amount: {
      name: 'Amount',
      alignment: 'flex-end',
    },
    status: {
      name: 'Status',
    },
    action: {
      name: '',
      field: 'component',
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const endDate = `${moment(
    new Date(moment().format('YYYY-MM-DD')),
    'DD/MM/YYYY'
  ).format('YYYY-MM-DD')} 23:59:59`;

  const startDate = `${moment(
    new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    'DD/MM/YYYY'
  ).format('YYYY-MM-DD')} 00:00:00`;

  const getData = () => {
    return paymentsListAPIResponse?.data?.payments?.map((payment) => {
      return {
        paymentId: {
          title: payment?.paymentRefCode || '<Not Available>',
          image: null,
          isHyperLink: true,
          navigate: () => {},
        },
        date: moment(payment?.paymentDate).format('Do MMM, YYYY'),
        customers: {
          companyName: payment?.customerName ? payment.customerName : '-',
          profilePic: '',
          status: '',
          isHyperLink: false,
          onClick: () => {},
          textOverflowLimit: 25,
        },
        paymentType: payment?.paymentType ?? '-',
        amount: getFormattedAmount(payment?.amountPaid, true),
        status: <PaymentStatusTags paymentStatus={payment?.status} />,
        action: (
          <div
            style={{
              cursor: 'pointer',
              color: '#32A7E8',
              fontSize: 13,
              textAlign: 'center',
            }}
            onClick={() => onSelect(payment)}
          >
            <span style={theme.fontConfig.semiBold}>Select</span>
            <Icon
              type="font-awesome5"
              name="arrow-circle-right"
              size={12}
              style={{
                marginLeft: 6,
              }}
              color={'#32A7E8'}
            />
          </div>
        ),
      };
    });
  };

  useEffect(() => {
    if (open) {
      setSearchKey('');
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      paymentsListAPI({
        sellerWorkspaceId: workspaceId,
        pageNo: 1,
        pageSize: 20,
        searchKey: searchKey,
        endDate: endDate,
        startDate: startDate,
      });
    }
  }, [searchKey, open]);

  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: { width: '55%', overflowX: 'hidden', zIndex: 999999 },
      }}
    >
      <div
        style={{
          backgroundColor: theme.drawer.header,
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          padding: 20,
        }}
      >
        <span
          style={{
            color: theme.text.primary,
            fontSize: 20,
            ...theme.fontConfig.semiBold,
          }}
        >
          {headingText}
        </span>
        <div style={{ display: 'flex', gap: 14 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid #D5DAE3',
              padding: '0 15px',
              background: '#fff',
              borderRadius: 6,
              minWidth: 280,
              gap: 5,
            }}
          >
            <img src={SVGS.SearchIconGrey} style={{ width: 20 }} />
            <input
              placeholder="Search with Customer Name or invoice number"
              style={{ border: 'none', width: '100%' }}
              onChange={(e) => setSearchKey(e?.target?.value)}
            />
          </div>
          <div></div>
          <IconButton aria-label="close">
            <img
              src={SHARED_SVGS.Default}
              onClick={onClose}
              style={{ cursor: 'pointer' }}
              alt=""
            />
          </IconButton>
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          flex: 1,
          overflow: 'hidden',
        }}
      >
        {paymentsListAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : paymentsListAPIResponse?.isSuccess &&
          paymentsListAPIResponse?.data?.payments?.length === 0 ? (
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <span style={{ ...theme.fontConfig.regular, textAlign: 'center' }}>
              No Records Found
            </span>
          </div>
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getData() || []}
            headerPaddingLeft={32}
            rowPaddingLeft={32}
            overrideCellWidth={true}
            showFixedColumnShadow={true}
          />
        )}
      </div>
    </Drawer>
  );
};
