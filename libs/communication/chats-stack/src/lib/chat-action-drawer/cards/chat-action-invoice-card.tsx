import React, { useEffect, useMemo } from 'react';
import { Invoice } from '@zonofi/seller-rtk-store';
import { ThemeContext, colors } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { ActionCardWrapper } from './action-card-wrapper';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import moment from 'moment';

interface ChatActionInvoiceCardProps {
  invoice: Invoice;
  onCheckUnCheck: (id: Invoice) => void;
  isSelected?: boolean;
  isReview?: boolean;
}

enum PaymentCodes {
  All_Payments = '',
  Pending = 'P',
  PartiallyPaid = 'PP',
  Paid = 'PD',
  Cancelled = 'C',
  OverDue = 'OD',
  UnPaid = 'UD',
}

export const ChatActionInvoiceCard: React.FC<ChatActionInvoiceCardProps> = ({
  invoice,
  isSelected,
  onCheckUnCheck,
  isReview,
}) => {
  const { theme } = React.useContext(ThemeContext);

  const getTag = (mainText: string, background: string, color: string) => (
    <div
      style={{
        backgroundColor: background,
        borderColor: 'transparent',
        borderRadius: 5,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingLeft: 5,
        paddingRight: 5,
        marginBottom: 3,
      }}
    >
      <span
        style={{
          color: color,
          fontSize: 12,
          ...theme.fontConfig.regular,
        }}
      >
        {mainText}
      </span>
    </div>
  );

  const getStatus = (status: string, theme: any) => {
    switch (status) {
      case PaymentCodes.All_Payments:
        return getTag(
          'All PAYMENTS',
          theme.orderStatusTags.submitted.backgroundColor,
          theme.orderStatusTags.submitted.text
        );
      case PaymentCodes.Cancelled:
        return getTag(
          'CANCELLED',
          theme.orderStatusTags.cancelled.backgroundColor,
          theme.orderStatusTags.cancelled.text
        );
      case PaymentCodes.PartiallyPaid:
        return getTag(
          'PARTIALLY PAID',
          theme.orderStatusTags.waiting.backgroundColor,
          theme.orderStatusTags.waiting.text
        );
      case PaymentCodes.OverDue:
        return getTag(
          'OVER DUE',
          theme.orderStatusTags.cancelled.backgroundColor,
          theme.orderStatusTags.cancelled.text
        );
      case PaymentCodes.Paid:
        return getTag(
          'PAID',
          theme.orderStatusTags.submitted.backgroundColor,
          theme.orderStatusTags.submitted.text
        );
      case PaymentCodes.Pending:
        return getTag(
          'PENDING',
          theme.orderStatusTags.waiting.backgroundColor,
          theme.orderStatusTags.waiting.text
        );
      case PaymentCodes.UnPaid:
        return getTag(
          'UN PAID',
          theme.orderStatusTags.waiting.backgroundColor,
          theme.orderStatusTags.waiting.text
        );
      default:
        return null;
    }
  };

  const subheadingStyle = {
    fontSize: 13,
    marginBottom: 5,
    ...theme.fontConfig.regular,
    color: colors.gray.primary,
  };

  return (
    <ActionCardWrapper selected={isSelected}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          <span
            style={{
              fontSize: 15,
              marginBottom: 3,
              color: theme.secondary,
              textDecoration: 'underline',
              ...theme.fontConfig.semiBold,
            }}
          >
            {invoice?.docNumber}
          </span>
          <span style={subheadingStyle}>
            Invoiced on {moment(invoice?.invoiceDate).format('Do MMM')}
          </span>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'self-end',
          }}
        >
          <div>{getStatus(invoice?.invoiceStatus, theme)}</div>
          <span style={subheadingStyle}>
            CO No:{' '}
            {invoice?.erpOrderNmber?.length ? invoice?.erpOrderNmber : '-'}
          </span>
        </div>
      </div>

      <div
        style={{
          background: colors.gray.opacity20,
          height: 1,
          width: '100%',
          marginTop: 3,
          marginBottom: 5,
        }}
      />
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'stretch',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={subheadingStyle}>Due Date</span>
          <span style={subheadingStyle}>Payment ID</span>
          <span style={subheadingStyle}>Amount Paid</span>
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            textAlign: 'right',
          }}
        >
          <span style={subheadingStyle}>
            {moment(invoice?.dueDate).format('Do MMM, YYYY')}
          </span>
          <span style={subheadingStyle}>
            {invoice?.payments?.[0]?.paymentRefCode ?? '-'}
          </span>
          <span style={subheadingStyle}>
            {invoice?.paidAmount ? invoice?.paidAmount : '-'}
          </span>
        </div>
      </div>
      <div
        style={{
          background: colors.gray.opacity20,
          height: 1,
          width: '100%',
          marginTop: 5,
          marginBottom: 8,
        }}
      />

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {!isReview &&
            (isSelected ? (
              <COMMS_SVGS.CheckboxChecked
                style={{
                  marginRight: 10,
                  cursor: 'pointer',
                }}
                onClick={() => onCheckUnCheck(invoice)}
              />
            ) : (
              <COMMS_SVGS.CheckboxUnchecked
                style={{
                  marginRight: 10,
                  cursor: 'pointer',
                }}
                onClick={() => onCheckUnCheck(invoice)}
              />
            ))}

          <span
            style={{
              fontSize: 12,
              ...theme.fontConfig.semiBold,
            }}
          >
            Invoice Amount: ₹{invoice?.invoiceAmount}
          </span>
        </div>
        {isReview && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <COMMS_SVGS.DeleteIcon
              style={{
                marginLeft: 8,
                cursor: 'pointer',
                color: colors.persianRed.color,
              }}
              width={20}
              onClick={() => onCheckUnCheck(invoice)}
            />
          </div>
        )}
      </div>
    </ActionCardWrapper>
  );
};
