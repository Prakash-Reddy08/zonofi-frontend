import React from 'react';
import { InviteUserType, OrderStatus } from '../types';
import { useGetLoggedInUserType } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { formatToIndianCurrency } from '../helpers';
import { colors, globalStyles } from '../styles';
import { ACTUAL_WIDTH } from '../constants';
import { Text } from '../common';

interface FeedsItemContentProps {
  userName: string;
  addInfo: any;
}

export enum userType {
  PRINCIPAL = 'principal',
  SALES_LOWER = 'sales',
  DISTRIBUTOR = 'distributor',
}

export const FeedsItemContent: React.FC<FeedsItemContentProps> = ({
  userName,
  addInfo,
}) => {
  const loggedUserType = useGetLoggedInUserType();
  const {
    orderValue = '',
    refOrderNumber = '',
    orderDate = '',
    status = '',
  } = addInfo || {};

  const formatOrderDate = (date: string) => {
    return moment(date).format("Do MMM YY', hh:mm A");
  };

  const mapStatusToStatement: {
    [key in userType]: {
      [key in OrderStatus]?: string;
    };
  } = {
    principal: {
      [OrderStatus.SUBMITTED_BY_CUSTOMER]: `A new order of ₹${formatToIndianCurrency(
        orderValue
      )} has been submitted by ${userName} with ${'sellerName'}.\nOrder Number: #${refOrderNumber}#\n${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.ADDING_ITEMS]: ``,
      [OrderStatus.CREATED]: `A new order of ${formatToIndianCurrency(
        orderValue
      )} has been created by ${'sellerName'} for ${userName}.\nOrder Number: #${refOrderNumber}#\n${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.CONFIRMED]: `Order #${refOrderNumber}# of ₹${formatToIndianCurrency(
        orderValue
      )}, created by ${'salesman'}, has been confirmed by the ${userName}  at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.BILLED]: `Invoice has been raised for Order #${refOrderNumber}#. Invoice ${'invoiceNumber'} for ₹${formatToIndianCurrency(
        orderValue
      )} was generated at ${formatOrderDate(orderDate)}`,
      [OrderStatus.APPROVED]: `Order #${refOrderNumber}# of ₹${formatToIndianCurrency(
        orderValue
      )}, placed by ${'orderByName'}, has been approved by ${'approveName'} at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.DELIVERED]: `Order  #${refOrderNumber}# with an invoice of ₹${formatToIndianCurrency(
        orderValue
      )} has been dispatched by ${'carrierName'} ${formatOrderDate(orderDate)}`,
      ...(loggedUserType === InviteUserType.CFA_LOWER && {
        [OrderStatus.WAITING_FOR_CONFIRMATION]: `Order #${refOrderNumber}# of ${formatToIndianCurrency(
          orderValue
        )} from ${userName} has been submitted and is awaiting your approval.\n
        Order Date: ${formatOrderDate(orderDate)}`,
      }),
    },
    distributor: {
      [OrderStatus.SUBMITTED_BY_CUSTOMER]: `Your order of ₹${formatToIndianCurrency(
        orderValue
      )} with ${'SellerName'} has been placed.\nOrder Number: #${refOrderNumber}#\n${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.ADDING_ITEMS]: ``,
      [OrderStatus.CREATED]: `A new order of ${formatToIndianCurrency(
        orderValue
      )} has been created by ${'sellerName'} for ${userName}.\nOrder Number: #${refOrderNumber}#\n${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.BILLED]: `A new invoice ${'invoiceNumber'} for Order #${refOrderNumber}# has been generated at ${formatOrderDate(
        orderDate
      )}. Amount: ${formatToIndianCurrency(orderValue)}.`,
      [OrderStatus.APPROVED]: `Order #${refOrderNumber}# of ₹${formatToIndianCurrency(
        orderValue
      )} has been approved by ${'approveName'} at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.DISPATCHED]: `Your order #${refOrderNumber}# with an invoice of ₹${formatToIndianCurrency(
        orderValue
      )} has been dispatched by ${'carrierName'} at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.DELIVERED]: `Your order #${refOrderNumber}# with an invoice of ₹${formatToIndianCurrency(
        orderValue
      )} has been delivered by ${'carrierName'} at ${formatOrderDate(
        orderDate
      )}`,
    },
    sales: {
      [OrderStatus.SUBMITTED_BY_CUSTOMER]: `A new order of ₹${formatToIndianCurrency(
        orderValue
      )} has been submitted by ${userName} with ${'SellerName'}.\nOrder Number: #${refOrderNumber}#\n${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.ADDING_ITEMS]: ``,
      [OrderStatus.CREATED]: `A new order of ${formatToIndianCurrency(
        orderValue
      )} has been created by ${'sellerName'} for ${userName}.\nOrder Number: #${refOrderNumber}#\n${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.CONFIRMED]: `Order #${refOrderNumber}# of ₹${formatToIndianCurrency(
        orderValue
      )}, created by ${'salesman'}, has been confirmed by the ${userName} at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.BILLED]: `An invoice of ₹${formatToIndianCurrency(
        orderValue
      )} has been raised for Order #${refOrderNumber}#. Invoice ${'invoiceNumber'} was generated for ${userName} ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.APPROVED]: `Order #${refOrderNumber}# of ₹${formatToIndianCurrency(
        orderValue
      )}, placed by ${'orderByName'}, has been approved by ${'approveName'} at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.DELIVERED]: `Order #${refOrderNumber}# with an invoice of ₹${formatToIndianCurrency(
        orderValue
      )} has been dispatched by ${'carrierName'} ${formatOrderDate(orderDate)}`,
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
              {
                color: colors['lightTheme'].brandiesBlue,
                maxWidth: ACTUAL_WIDTH * 0.74,
              },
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
