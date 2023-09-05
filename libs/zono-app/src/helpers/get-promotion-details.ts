import { Strings } from '../constants';
import { colors } from '../styles';
import { SchemeTypes } from '../types';

export const getPromotionDetails = (
  type: string,
  baseQty: number,
  offer: number
) => {
  let backgroundColor = '';
  let textColor = '';
  let text = '';
  switch (type) {
    case SchemeTypes.PRODUCTDISCOUNT:
      backgroundColor = colors['lightTheme'].champagnePink;
      textColor = colors['lightTheme'].burntUmber;
      text = Strings.BUY_X_GET_Y_PERCENT_OFF.replace(
        'X',
        baseQty.toString()
      ).replace('Y', offer.toString());
      break;
    case SchemeTypes.BUYXGETY:
      backgroundColor = colors['lightTheme'].classicRose;
      textColor = colors['lightTheme'].boysenBerry;
      text = Strings.BUY_X_GET_Y_FREE.replace('X', baseQty.toString()).replace(
        'Y',
        offer.toString()
      );
      break;
    default:
      break;
  }
  return { backgroundColor, text, textColor };
};
