import React from 'react';
import { Strings } from '../constants';
import { InviteUserType, OrderStatus } from '../types';
import { useGetLoggedInUserType, Event } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { formatToIndianCurrency } from '../helpers';

interface FeedsItemTitleProps {
  item: Event;
  addInfo: any;
  entityType: string;
}

export enum userType {
  PRINCIPAL = 'principal',
  SALES_LOWER = 'sales',
  DISTRIBUTOR = 'distributor',
}

export const FeedsItemTitle: React.FC<FeedsItemTitleProps> = ({
  item,
  addInfo,
  entityType,
}) => {
  const loggedUserType = useGetLoggedInUserType();
  const { userName } = item;
  const { orderValue, refOrderNumber, orderDate, status } = addInfo;

  const formatOrderDate = (date: string) => {
    return moment(date).format("Do MMM YY', hh:mm A");
  };

  const mapStatusToStatement: {
    [key in userType]: {
      [key in OrderStatus]?: string;
    };
  } = {
    principal: {
      [OrderStatus.SUBMITTED_BY_CUSTOMER]: `A new order of ${formatToIndianCurrency(
        orderValue
      )} has been submitted by ${userName} with ${'sellerName'}. Order Number: #${refOrderNumber}\n${formatOrderDate(
        orderDate
      )}`,
      // [OrderStatus.SUBMITTED_BY_SALES]: `A new order of ${formatToIndianCurrency(
      //   orderValue
      // )} has been submitted by ${'salesman'} for ${userName} with ${'sellerName'}. Order Number: #${refOrderNumber}\n${formatOrderDate(
      //   orderDate
      // )}`,
      // [OrderStatus.CREATED]: `A new order of ${formatToIndianCurrency(
      //   orderValue
      // )} has been created by ${'sellerName'} for ${userName}. Order Number: #${refOrderNumber}\n${formatOrderDate(
      //   orderDate
      // )}`,
      [OrderStatus.CONFIRMED]: `Order #${refOrderNumber} of ${formatToIndianCurrency(
        orderValue
      )}, created by ${'salesman'}, has been confirmed by the ${userName}  at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.BILLED]: `Invoice has been raised for Order #${refOrderNumber}. Invoice ${'invoiceNumber'} for ${formatToIndianCurrency(
        orderValue
      )} was generated at ${formatOrderDate(orderDate)}`,
      [OrderStatus.APPROVED]: `Order #${refOrderNumber} of ${formatToIndianCurrency(
        orderValue
      )}, placed by ${'orderByName'}, has been approved by ${'approveName'} at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.DELIVERED]: `Order  #${refOrderNumber} with an invoice of ${formatToIndianCurrency(
        'invoiceValue'
      )} has been dispatched by ${'carrierName'} ${formatOrderDate(orderDate)}`,
      ...(loggedUserType === InviteUserType.CFA_LOWER && {
        [OrderStatus.WAITING_FOR_CONFIRMATION]: `Order #${refOrderNumber} of ${formatToIndianCurrency(
          orderValue
        )} from ${userName} has been submitted and is awaiting your approval.\n
        Order Date: ${formatOrderDate(orderDate)}`,
      }),
    },
    distributor: {
      [OrderStatus.SUBMITTED_BY_CUSTOMER]: `Your order of ${formatToIndianCurrency(
        orderValue
      )} with ${'SellerName'} has been placed. Order Number: #${refOrderNumber} \n${formatOrderDate(
        orderDate
      )}`,
      // [OrderStatus.SUBMITTED_BY_SALES]: `A new order of ${formatToIndianCurrency(
      //   orderValue
      // )} has been submitted by ${'salesman'} for ${userName} with ${'sellerName'}. Order Number: #${refOrderNumber} \n${formatOrderDate(
      //   orderDate
      // )}`,
      // [OrderStatus.CREATED]: `A new order of ${formatToIndianCurrency(
      //   orderValue
      // )} has been created by ${'sellerName'} for ${userName}. Order Number: #${refOrderNumber}\n${formatOrderDate(
      //   orderDate
      // )}`,
      [OrderStatus.BILLED]: `A new invoice ${'invoiceNumber'} for Order #${refOrderNumber} has been generated at ${formatOrderDate(
        orderDate
      )}. Amount: ${formatToIndianCurrency(orderValue)}.`,
      [OrderStatus.APPROVED]: `Order #${refOrderNumber} of ${formatToIndianCurrency(
        orderValue
      )} has been approved by ${'approveName'} at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.DISPATCHED]: `Your order #${refOrderNumber} with an invoice of ${formatToIndianCurrency(
        'invoiceValue'
      )} has been dispatched by ${'carrierName'} at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.DELIVERED]: `Your order #${refOrderNumber} with an invoice of ${formatToIndianCurrency(
        'invoiceValue'
      )} has been delivered by ${'carrierName'} at ${formatOrderDate(
        orderDate
      )}`,
    },
    sales: {
      [OrderStatus.SUBMITTED_BY_CUSTOMER]: `A new order of ${formatToIndianCurrency(
        orderValue
      )} has been submitted by ${userName} with ${'SellerName'}. Order Number: #${refOrderNumber} \n${formatOrderDate(
        orderDate
      )}`,
      // [OrderStatus.SUBMITTED_BY_SALES]: `A new order of ${formatToIndianCurrency(
      //   orderValue
      // )} has been submitted by ${'salesman'} for ${userName} with ${'sellerName'}. Order Number: #${refOrderNumber} \n${formatOrderDate(
      //   orderDate
      // )}`,
      // [OrderStatus.CREATED]: `A new order of ${formatToIndianCurrency(
      //   orderValue
      // )} has been created by ${'sellerName'} for ${userName}. Order Number: #${refOrderNumber}\n${formatOrderDate(
      //   orderDate
      // )}`,
      [OrderStatus.CONFIRMED]: `Order #${refOrderNumber} of ${formatToIndianCurrency(
        orderValue
      )}, created by ${'salesman'}, has been confirmed by the ${userName}  at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.BILLED]: `An invoice of ${formatToIndianCurrency(
        orderValue
      )} has been raised for Order #${refOrderNumber}. Invoice ${'invoiceNumber'} was generated for ${userName} ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.APPROVED]: `Order #${refOrderNumber} of ${formatToIndianCurrency(
        orderValue
      )}, placed by ${'orderByName'}, has been approved by ${'approveName'} at ${formatOrderDate(
        orderDate
      )}`,
      [OrderStatus.DELIVERED]: `Order  #${refOrderNumber} with an invoice of ${formatToIndianCurrency(
        'invoiceValue'
      )} has been dispatched by ${'carrierName'} ${formatOrderDate(orderDate)}`,
    },
  };

  const getStatements = (entityType: string, status: OrderStatus) => {
    const entityMap =
      mapStatusToStatement[
        loggedUserType as keyof typeof mapStatusToStatement
      ] || mapStatusToStatement['principal'];
    return entityMap?.[status] || '';
  };

  return <>{getStatements(entityType, status as OrderStatus)}</>;
};
