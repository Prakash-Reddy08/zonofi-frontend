import React from 'react';
import { InviteUserType, OrderStatus } from '../types';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { formatToIndianCurrency } from '../helpers';
import { colors, globalStyles } from '../styles';
import { ACTUAL_WIDTH } from '../constants';
import { Text } from '../common';
import { isEmpty, isNull } from 'lodash';
import { i18nService } from '@zonofi/i18n';

interface FeedsItemContentProps {
  user_Name: string;
  addInfo: any;
}

export enum userType {
  PRINCIPAL = 'principal',
  SALES_LOWER = 'sales',
  DISTRIBUTOR = 'distributor',
}

export const FeedsItemContent: React.FC<FeedsItemContentProps> = ({
  user_Name,
  addInfo,
}) => {
  const loggedUserType = useGetLoggedInUserType();
  const {
    orderValue = '',
    refOrderNumber = '',
    orderDate = '',
    status = '',
    totalWithTax = '',
  } = addInfo || {};
  const formatOrderDate = (date: string) => {
    return moment(date).format("Do MMM YY', hh:mm A");
  };

  const userName = isNull(user_Name) || isEmpty(user_Name) ? 'N.A.' : user_Name;

  const mapStatusToStatement: {
    [key in userType]: {
      [key in OrderStatus]?: string;
    };
  } = {
    principal: {
      [OrderStatus.SUBMITTED_BY_CUSTOMER]: `A new order of ${i18nService.getCurrencySymbol()}${formatToIndianCurrency(
        orderValue
      )} has been submitted by ${userName}.\nOrder Number: #${refOrderNumber}#\n${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.ADDING_ITEMS]: `A new item added from ${userName} at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.BILLED]: `Invoice has been raised for Order #${refOrderNumber}# was generated at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.APPROVED]: `Order #${refOrderNumber}# of ${i18nService.getCurrencySymbol()}${formatToIndianCurrency(
        orderValue
      )}, has been approved at ${formatOrderDate(orderDate)}`,
      [OrderStatus.DELIVERED]: `Order  #${refOrderNumber}# with an invoice has been delivered at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.DISPATCHED]: `Order #${refOrderNumber}# with an invoice has been dispatched at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.CANCELLED]: `Order #${refOrderNumber}# has been cancelled at ${formatOrderDate(
        orderDate
      )}`,
      ...(loggedUserType === InviteUserType.CFA_LOWER && {
        [OrderStatus.WAITING_FOR_CONFIRMATION]: `Order #${refOrderNumber}# of ${formatToIndianCurrency(
          orderValue
        )} from ${userName} has been submitted and is awaiting your approval.\n
        Order Date: ${formatOrderDate(orderDate)}`,
      }),
    },
    distributor: {
      [OrderStatus.SUBMITTED_BY_CUSTOMER]: `Your order of ${i18nService.getCurrencySymbol()}${formatToIndianCurrency(
        orderValue
      )} has been placed.\nOrder Number: #${refOrderNumber}#\n${formatOrderDate(orderDate)}`,
      [OrderStatus.ADDING_ITEMS]: `A item has been added at ${formatOrderDate(orderDate)}`,
      [OrderStatus.BILLED]: `A new invoice for Order #${refOrderNumber}# has been generated at ${formatOrderDate(
        orderDate
      )}.`,
      [OrderStatus.APPROVED]: `Order #${refOrderNumber}# of ${i18nService.getCurrencySymbol()}${formatToIndianCurrency(
        orderValue
      )} has been approved at ${formatOrderDate(orderDate)}`,
      [OrderStatus.DISPATCHED]: `Your order #${refOrderNumber}# with an invoice has been dispatched at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.DELIVERED]: `Your order #${refOrderNumber}# with an invoice has been delivered at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.CANCELLED]: `Your order #${refOrderNumber}# has been cancelled at ${formatOrderDate(
        orderDate
      )}`,
    },
    sales: {
      [OrderStatus.SUBMITTED_BY_CUSTOMER]: `A new order of ${i18nService.getCurrencySymbol()}${formatToIndianCurrency(
        orderValue
      )} has been submitted by ${userName}.\nOrder Number: #${refOrderNumber}#\n${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.ADDING_ITEMS]: `A new item added from ${userName} at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.BILLED]: `An invoice has been raised for Order #${refOrderNumber}#. Invoice was generated for ${userName} ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.APPROVED]: `Order #${refOrderNumber}# of ${i18nService.getCurrencySymbol()}${formatToIndianCurrency(
        orderValue
      )}, placed, has been approved at ${formatOrderDate(orderDate)}`,
      [OrderStatus.DELIVERED]: `Order #${refOrderNumber}# with an invoice has been delivered ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.DISPATCHED]: `Order #${refOrderNumber}# with an invoice has been dispatched at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.CANCELLED]: `Order #${refOrderNumber}# has been cancelled at ${formatOrderDate(
        orderDate
      )}`,
    },
  };

  const getStatements = (status: OrderStatus) => {
    const entityMap =
      mapStatusToStatement[
        loggedUserType as keyof typeof mapStatusToStatement
      ] || mapStatusToStatement['principal'];
    return entityMap?.[status] || '';
  };

  const renderTextWithRefOrderNumber = (text: string) => {
    const parts = text.split('#');
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        return (
          <Text
            key={index}
            style={[
              globalStyles.ttHovesRegular12,
              { color: colors['lightTheme'].brandiesBlue },
            ]}
          >
            #{part}
          </Text>
        );
      }
      return part;
    });
  };

  const statement = getStatements(status as OrderStatus);
  const renderedText = renderTextWithRefOrderNumber(statement);

  return (
    <Text
      style={[
        globalStyles.ttHovesRegular12,
        {
          color: colors['lightTheme'].textSecondary,
          maxWidth: ACTUAL_WIDTH * 0.74,
        },
      ]}
    >
      {renderedText}
    </Text>
  );
};
