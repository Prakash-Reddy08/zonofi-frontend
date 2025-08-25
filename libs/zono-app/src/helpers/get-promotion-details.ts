import { Strings } from '../locales';
import { colors } from '../styles';
import { SchemeTypes } from '../types';

export const getPromotionDetails = (
  type: string,
  baseQty: number,
  offer: number,
  maxQty = 999999,
  promotionName = '',
) => {
  let backgroundColor = '';
  let textColor = '';
  let text = '';
  let description = '';
  switch (type) {
    case SchemeTypes.PRODUCTDISCOUNT:
      backgroundColor = colors['lightTheme'].white;
      textColor = colors['lightTheme'].limeGreen;
      text = Strings.BUY_X_GET_Y_PERCENT_OFF.replace(
        'X',
        baseQty.toString(),
      ).replace('Y', offer.toString());
      description = Strings.BUY_X_GET_Y_PERCENT_OFF_DESC.replace(
        'X',
        baseQty.toString(),
      )
        .replace('Y', offer.toString())
        .replace('Z', maxQty.toString());
      break;
    case SchemeTypes.BUYXGETY:
      backgroundColor = colors['lightTheme'].white;
      textColor = colors['lightTheme'].lightPurple;
      text = Strings.BUY_X_GET_Y.replace('X', baseQty.toString()).replace(
        'Y',
        offer.toString(),
      );
      description = Strings.BUY_X_GET_Y_FREE_DESC.replace(
        'X',
        baseQty.toString(),
      )
        .replace('Y', offer.toString())
        .replace('Z', maxQty.toString());
      break;
    default:
      backgroundColor = colors['lightTheme'].classicPurple;
      textColor = colors['lightTheme'].lightPurple;
      text = promotionName;
      break;
  }
  return { backgroundColor, text, textColor, description };
};
