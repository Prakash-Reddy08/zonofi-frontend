import React, { useContext } from 'react';
import { ThemeContext, colors, fontConfig } from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { PaymentStatusTags } from '@zonofi/commerce-common';
import { useSearchParams } from 'react-router-dom';

/* eslint-disable-next-line */
export interface PaymentDetailsHeaderProps {
  title?: string;
  goBack: () => void;
  status?: string;
  totalRecords?: string;
}

export const PaymentDetailsHeader: React.FC<PaymentDetailsHeaderProps> = ({
  title,
  goBack,
  status,
  totalRecords,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [searchParams] = useSearchParams();

  return (
    <div
      style={{
        backgroundColor: 'white',
        padding: '10px',
        borderRadius: '4px',
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
      }}
    >
      <Icon
        type={'entypo'}
        name={'chevron-thin-left'}
        onPress={() => goBack()}
        size={16}
      />
      <span
        style={{
          color: theme.text.primary,
          fontSize: '16px',
          fontFamily: theme.fontConfig.regular.fontFamily,
        }}
        onClick={() => goBack()}
      >
        {title}
      </span>
      {status && <PaymentStatusTags paymentStatus={status} />}
      {totalRecords && (
        <div
          style={{
            backgroundColor: theme.table.tag,
            padding: '6px',
            borderRadius: '4px',
            width: 'fit-content',
          }}
        >
          <div
            style={{
              ...fontConfig.default.semiBold,
              fontSize: '10px',
              color: colors.manatee.color,
            }}
          >
            {`Total Records : ${totalRecords}`}
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentDetailsHeader;
