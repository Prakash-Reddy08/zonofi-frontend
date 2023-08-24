import { Strings } from '../constants';
import { SchemeTypes } from '../types';

export const getPromotionDetails = (
  type: string,
  baseQty: number,
  offer: number
) => {
  switch (type) {
    case SchemeTypes.PRODUCTDISCOUNT:
      return Strings.BUY_X_GET_Y_PERCENT_OFF.replace(
        'X',
        baseQty.toString()
      ).replace('Y', offer.toString());
    case SchemeTypes.BUYXGETY:
      return Strings.BUY_X_GET_Y_FREE.replace('X', baseQty.toString()).replace(
        'Y',
        offer.toString()
      );
  }
};
