import {
  ClaimAddInfo,
  EntityType,
  OrderAddInfo,
  OrderStatus,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { SVGS } from '../assets';
import { getTypedArg } from '../helpers';

interface FeedsItemIconProps {
  addInfo: any;
  entityType: string;
}

export const FeedsItemIcon: React.FC<FeedsItemIconProps> = ({
  addInfo,
  entityType,
}) => {
  const cases = {
    [EntityType.Order]: (addInfo: any) => {
      const addInfoT = getTypedArg<OrderAddInfo>(addInfo);
      return getOrderIcons(addInfoT.status);
    },

    [EntityType.Claim]: (addInfo: any) => {
      const addInfoT = getTypedArg<ClaimAddInfo>(addInfo);
      return getClaimIcons(addInfoT.status);
    },

    default: () => {
      return null;
    },
  };
  const getIcons = (entityType: string, addInfo: any) => {
    if (cases[entityType]) {
      return cases[entityType](addInfo);
    } else {
      return cases[entityType]('default');
    }
  };
  const getOrderIcons = (status: string) => {
    switch (status) {
      case OrderStatus.CREATED:
        return <SVGS.Created />;
      case OrderStatus.ADDING_ITEMS:
        return <SVGS.AddingItems />;
      case OrderStatus.SHIPPED:
        return <SVGS.Shipped />;
      case OrderStatus.CANCELLED:
        return <SVGS.Cancelled />;
      case OrderStatus.CONFIRMED:
        return <SVGS.Confirmed />;
      case OrderStatus.BILLED:
        return <SVGS.Billed />;
      case OrderStatus.WAITING_FOR_CONFIRMATION:
        return <SVGS.WaitingForCNF />;
      default:
        return <SVGS.Created />;
    }
  };

  const getClaimIcons = (status: string) => {
    switch (status) {
      case OrderStatus.CREATED:
        return <SVGS.Created />;
      case OrderStatus.ADDING_ITEMS:
        return <SVGS.AddingItems />;
      case OrderStatus.SHIPPED:
        return <SVGS.Shipped />;
      case OrderStatus.CANCELLED:
        return <SVGS.Cancelled />;
      case OrderStatus.CONFIRMED:
        return <SVGS.Confirmed />;
      case OrderStatus.BILLED:
        return <SVGS.Billed />;
      case OrderStatus.WAITING_FOR_CONFIRMATION:
        return <SVGS.WaitingForCNF />;
      default:
        return <SVGS.Created />;
    }
  };
  return getIcons(entityType, addInfo);
};
