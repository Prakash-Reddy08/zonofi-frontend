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
import _ from 'lodash';

interface FeedsItemTitleProps {
  addInfo: any;
  entityType: string;
}

export const FeedsItemTitle: React.FC<FeedsItemTitleProps> = ({
  addInfo,
  entityType,
}) => {
  const mapStatusToStatement = {
    [OrderStatus.CREATED]: 'X_SUCCESS_CREATED',
    [OrderStatus.ADDING_ITEMS]: 'X_ADDING_ITEMS',
    [OrderStatus.SHIPPED]: 'X_SUCCESS_SHIPPED',
    [OrderStatus.CANCELLED]: 'X_CANCELLED',
    [OrderStatus.CONFIRMED]: 'X_CONFIRMED',
    [OrderStatus.BILLED]: 'X_BILLED',
    [OrderStatus.WAITING_FOR_CONFIRMATION]: 'X_AWAIT_CFA',
    [OrderStatus.SUBMITTED_BY_SALES]: 'X_SUBMIT_SALES',
    [OrderStatus.SUBMITTED_BY_CUSTOMER]: 'X_SUBMIT_CUSTOMER',
    [OrderStatus.APPROVED]: 'X_APPROVED',
    [ClaimStatus.INVOICE]: 'RETURNS_INVOICE',
    [ClaimStatus.REJECTED]: 'REUTRNS_REJECTED',
    [ClaimStatus.IN_REVIEW]: 'RETURNS_INREVIEW',
  };

  const getStatements = (entityType: string, status: string) => {
    if (!_.isNil(mapStatusToStatement[status])) {
      const stringsKey = mapStatusToStatement[status];
      const statement: string = Strings[stringsKey];
      return statement.replace('X', _.capitalize(entityType));
    } else {
      return '';
    }
  };

  return getStatements(entityType, addInfo?.status);
};
