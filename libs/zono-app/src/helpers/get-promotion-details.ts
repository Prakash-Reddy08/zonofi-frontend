import { Strings } from '../constants';
import { colors } from '../styles';
import { SchemeTypes } from '../types';

export const getPromotionDetails = (
  type: string,
  baseQty: number,
  offer: number,
  maxQty = 999999
) => {
  let backgroundColor = '';
  let textColor = '';
  let text = '';
  let description = '';
  switch (type) {
    case SchemeTypes.PRODUCTDISCOUNT:
      backgroundColor = colors['lightTheme'].white;
      textColor = colors['lightTheme'].red70Opacity;
      text = Strings.BUY_X_GET_Y_PERCENT_OFF.replace(
        'X',
        baseQty.toString()
      ).replace('Y', offer.toString());
      description = Strings.BUY_X_GET_Y_PERCENT_OFF_DESC.replace(
        'X',
        baseQty.toString()
      )
        .replace('Y', offer.toString())
        .replace('Z', maxQty.toString());
      break;
    case SchemeTypes.BUYXGETY:
      backgroundColor = colors['lightTheme'].white;
      textColor = colors['lightTheme'].lightPurple;
      text = Strings.BUY_X_GET_Y.replace('X', baseQty.toString()).replace(
        'Y',
        offer.toString()
      );
      description = Strings.BUY_X_GET_Y_FREE_DESC.replace(
        'X',
        baseQty.toString()
      )
        .replace('Y', offer.toString())
        .replace('Z', maxQty.toString());
      break;
    default:
      break;
  }
  return { backgroundColor, text, textColor, description };
};
