import {
  ClaimAddInfo,
  EntityType,
  OrderAddInfo,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { SVGS } from '../assets';
import { getTypedArg } from '../helpers';
import { Strings } from '../constants';
import { ClaimStatus, OrderStatus } from '../types';

interface FeedsItemTitleProps {
  addInfo: any;
  entityType: string;
}

export const FeedsItemTitle: React.FC<FeedsItemTitleProps> = ({
  addInfo,
  entityType,
}) => {
  const cases = {
    [EntityType.Order]: (addInfo: any) => {
      const addInfoT = getTypedArg<OrderAddInfo>(addInfo);
      return getOrderStatements(addInfoT.status);
    },

    [EntityType.Claim]: (addInfo: any) => {
      const addInfoT = getTypedArg<ClaimAddInfo>(addInfo);
      return getClaimStatements(addInfoT.status);
    },

    default: () => {
      return null;
    },
  };

  const getOrderStatements = (status: string) => {
    let statement = '';
    switch (status) {
      case OrderStatus.CREATED:
        statement = Strings.X_SUCCESS_CREATED.replace('X', Strings.ORDERS);
        break;
      case OrderStatus.ADDING_ITEMS:
        statement = Strings.X_ADDING_ITEMS.replace('X', Strings.ORDERS);
        break;
      case OrderStatus.SHIPPED:
        statement = Strings.X_SUCCESS_SHIPPED.replace('X', Strings.ORDERS);
        break;
      case OrderStatus.CANCELLED:
        statement = Strings.X_CANCELLED.replace('X', Strings.ORDERS);
        break;
      case OrderStatus.CONFIRMED:
        statement = Strings.X_CONFIRMED.replace('X', Strings.ORDERS);
        break;
      case OrderStatus.BILLED:
        statement = Strings.X_BILLED.replace('X', Strings.ORDERS);
        break;
      case OrderStatus.WAITING_FOR_CONFIRMATION:
        statement = Strings.X_AWAIT_CFA.replace('X', Strings.ORDERS);
        break;
      case OrderStatus.SUBMITTED_BY_SALES:
        statement = Strings.X_SUBMIT_SALES.replace('X', Strings.ORDERS);
        break;
      case OrderStatus.SUBMITTED_BY_CUSTOMER:
        statement = Strings.X_SUBMIT_CUSTOMER.replace('X', Strings.ORDERS);
        break;
      case OrderStatus.APPROVED:
        statement = Strings.X_APPROVED.replace('X', Strings.ORDERS);
        break;
      default:
        break;
    }
    return statement;
  };

  const getClaimStatements = (status: string) => {
    let statement = '';

    switch (status) {
      case ClaimStatus.CONFIRMED:
        statement = Strings.X_CONFIRMED.replace('X', 'Returns');
        break;
      case ClaimStatus.INVOICE:
        statement = Strings.RETURNS_INVOICE;
        break;
      case ClaimStatus.REJECTED:
        statement = Strings.REUTRNS_REJECTED;
        break;
      case ClaimStatus.IN_REVIEW:
        statement = Strings.RETURNS_INREVIEW;
        break;
      case ClaimStatus.SUBMITTED_BY_CUSTOMER:
        statement = Strings.X_SUBMIT_CUSTOMER.replace('X', 'Returns');
        break;
      case ClaimStatus.APPROVED:
        statement = Strings.X_APPROVED.replace('X', 'Returns');
        break;
      default:
        break;
    }

    return statement;
  };
  const getStatements = (entityType: string, addInfo: any) => {
    if (cases[entityType]) {
      return cases[entityType](addInfo);
    } else {
      return cases[entityType]('default');
    }
  };

  return getStatements(entityType, addInfo);
};
