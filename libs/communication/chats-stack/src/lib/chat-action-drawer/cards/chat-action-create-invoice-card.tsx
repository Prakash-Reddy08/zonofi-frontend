import { LineData } from '@zonofi/seller-rtk-store';
import { ThemeContext, colors, getFormattedAmount } from '@zonofi/shared';
import React, { useContext } from 'react';
import Icon from 'react-native-easy-icon';
import { ActionCardWrapper } from './action-card-wrapper';

interface ChatActionCreateInvoiceCardProps {
  line: LineData;
}

export const ChatActionCreateInvoiceCard: React.FC<
  ChatActionCreateInvoiceCardProps
> = ({ line }) => {
  const theme = useContext(ThemeContext).theme;
  return (
    <ActionCardWrapper selected={true}>
      <span
        style={{
          ...theme.fontConfig.regular,
          color: colors.gray.primary,
          fontSize: 12,
          marginBottom: 3,
        }}
      >
        SKU: {line?.productVariant?.sku}
      </span>
      <span
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: 14,
          marginBottom: 3,
          color: theme.secondary,
          textDecoration: 'underline',
        }}
      >
        {line?.productVariant?.translations?.[0]?.name}
      </span>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'end',
        }}
      >
        <span
          style={{
            fontSize: 14,
            ...theme.fontConfig.regular,
            color: colors.gray.primary,
          }}
        >
          MOQ: {line?.minOrderQty}
        </span>
        <Icon
          name="dot-single"
          type="entypo"
          color={colors.gray.primary}
          size={14}
        />
        <span
          style={{
            fontSize: 14,
            ...theme.fontConfig.regular,
            color: colors.gray.primary,
          }}
        >
          Price: {getFormattedAmount(Number(line?.unitPrice))}
        </span>
      </div>
      <div
        style={{
          background: colors.gray.opacity20,
          height: 1,
          width: '100%',
          marginTop: 8,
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
            flexDirection: 'column',
          }}
        >
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 12,
              marginBottom: 3,
            }}
          >
            Total: {getFormattedAmount(Number(line?.linePriceWithTax))}
          </span>
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 12,
              marginBottom: 3,
            }}
          >
            Invoice Value:{' '}
            {getFormattedAmount(
              Number(line?.invoiceLineSummary?.totalAmount)
            ) ?? '-'}
          </span>
        </div>
        <div></div>
      </div>
    </ActionCardWrapper>
  );
};
