import React, { useEffect, useMemo } from 'react';
import {
  Invoice,
  getWorkspaceId,
  useAppSelector,
  useDownloadOrderInvoiceMutation,
} from '@zonofi/seller-rtk-store';
import { LoadingSpinner, ThemeContext, colors } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { ActionCardWrapper } from './action-card-wrapper';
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
  const workspaceId = useAppSelector(getWorkspaceId);

  const [downloadInvoiceAPI, downloadInvoiceAPIResponse] =
    useDownloadOrderInvoiceMutation();

  const onDownload = (selectedInvoice: Invoice) => {
    downloadInvoiceAPI({
      workspaceId: workspaceId,
      body: {
        invoiceIds: [selectedInvoice?.id],
        downloadFormat: 'text/csv',
        includePayment: true,
        startDate: '',
        endDate: '',
        downloadType: 'AIOCD',
      },
    });
  };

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

  useEffect(() => {
    if (
      downloadInvoiceAPIResponse?.isSuccess &&
      downloadInvoiceAPIResponse?.data
    ) {
      const blob = new Blob([downloadInvoiceAPIResponse?.data], {
        type: `text/csv`,
      });
      const filename = `${invoice?.docNumber}.csv`;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    }
  }, [downloadInvoiceAPIResponse]);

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
            alignItems: 'stretch',
          }}
        >
          <COMMS_SVGS.Invoice width={30} height={30} />
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              marginLeft: 5,
            }}
          >
            <span
              style={{
                fontSize: 15,
                color: theme.secondary,
                textDecoration: 'underline',
                lineHeight: '1',
                ...theme.fontConfig.semiBold,
              }}
            >
              {invoice?.docNumber}
            </span>

            <span style={subheadingStyle}>
              Invoiced on {moment(invoice?.invoiceDate).format('Do MMM')}
            </span>
          </div>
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
          {invoice?.paidAmount !== 0 && (
            <span style={subheadingStyle}>Amount Paid</span>
          )}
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
          {invoice?.paidAmount !== 0 && (
            <span style={subheadingStyle}>
              {invoice?.paidAmount ? invoice?.paidAmount : '-'}
            </span>
          )}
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
                  color: theme.secondary,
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
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {downloadInvoiceAPIResponse?.isLoading ? (
            <LoadingSpinner size={'small'} />
          ) : (
            <COMMS_SVGS.DownloadIconBlue
              style={{
                cursor: 'pointer',
              }}
              width={18}
              onClick={() => onDownload(invoice)}
              color={theme.secondary}
            />
          )}
          {isReview && (
            <COMMS_SVGS.DeleteIcon
              style={{
                marginLeft: 8,
                cursor: 'pointer',
                color: colors.persianRed.color,
              }}
              width={20}
              onClick={() => onCheckUnCheck(invoice)}
            />
          )}
        </div>
      </div>
    </ActionCardWrapper>
  );
};
