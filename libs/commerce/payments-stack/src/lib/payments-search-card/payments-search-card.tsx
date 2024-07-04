/* eslint-disable-next-line */
import React from 'react';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { View, Text } from 'react-native';
import Parser from 'html-react-parser';
import { SearchCard } from '@zonofi/seller-design-system';
import { getPaymentStatus } from '../payments-list/payments-list';
import _ from 'lodash';
import { OrderStatusTags } from '@zonofi/commerce-common';

export interface PaymentsSearchCardProps {
  id: string;
  date: string;
  paymentId: string;
  status: string;
  customerName: string;
  amount: string;
  paymentType: string;
  enableDivider?: boolean;
}

export const PaymentsSearchCard: React.FC<PaymentsSearchCardProps> = ({
  id,
  date,
  paymentId,
  status,
  customerName,
  amount,
  paymentType,
  enableDivider,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  console.log(
    id,
    date,
    paymentId,
    customerName,
    amount,
    paymentType,
    enableDivider
  );
  console.log('isSearchCard Rendering');
  return (
    <SearchCard
      left={
        <View>
          <View style={{ flexDirection: 'row' }}>
            <Text
              style={{
                fontSize: 16,
                paddingBottom: 8,
                color: theme.text.primary,
              }}
            >
              {Parser(
                `paymentId: ${paymentId} | created Date: ${date} | status: ${getPaymentStatus(
                  status,
                  theme
                )}`
              )}
            </Text>
            <OrderStatusTags orderStatus={status} inList={true} />
          </View>
          <Text
            style={{
              fontSize: 12,
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.text.primary,
            }}
          >
            {` ${
              !_.isEmpty(customerName) ? `Customer Name: ${customerName} |` : ''
            } Payment Type: ${paymentType} | Amount: ${amount} `}
          </Text>
        </View>
      }
      right={<></>}
      enableDivider={enableDivider}
    />
  );
};

export default PaymentsSearchCard;
