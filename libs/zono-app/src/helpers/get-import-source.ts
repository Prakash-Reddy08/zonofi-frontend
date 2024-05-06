import { Strings } from '../constants';
import { colors } from '../styles';
import { ImportSourceEnum } from '../types';

export enum FileTypeEnum {
  ORDER = 'Order',
  RETURN = 'Return',
}

export const getImportSource = (importSource: string, type: FileTypeEnum) => {
  let text = '';
  let textColor = '';
  let backgroundColor = '';
  let fontSize;
  let fontFamily;
  switch (importSource) {
    case ImportSourceEnum.UPLOAD:
      text = Strings.UPLOAD;
      textColor = colors['lightTheme'].metallicSunburst;
      backgroundColor = colors['lightTheme'].metallicSunburstOpacity20;
      break;
    case ImportSourceEnum.EMAIL:
      text = Strings.EMAIL;
      textColor = colors['lightTheme'].milkChocolate;
      backgroundColor = colors['lightTheme'].milkChocolateOpacity20;
      break;
    case ImportSourceEnum.DTERP:
      text = Strings.DTERP;
      textColor = colors['lightTheme'].boysenBerry;
      backgroundColor = colors['lightTheme'].boysenberryOpacity20;
      break;
    case ImportSourceEnum.WHATSAPP:
      text = Strings.WHATSAPP;
      textColor = colors['lightTheme'].boysenBerry;
      backgroundColor = colors['lightTheme'].boysenberryOpacity20;
      break;
    case ImportSourceEnum.SALES:
      text = Strings.SALESMAN;
      textColor = colors['lightTheme'].boysenBerry;
      backgroundColor = colors['lightTheme'].boysenberryOpacity20;
      break;
    default:
      text = Strings.MANUAL;
      textColor = colors['lightTheme'].crayolaBlue;
      backgroundColor = colors['lightTheme'].azureishWhite;
  }
  return {
    backgroundColor: backgroundColor,
    color: textColor,
    text: `${text} ${type}`,
    fontSize: fontSize,
    fontFamily: fontFamily,
  };
};
