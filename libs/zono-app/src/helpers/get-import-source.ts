import { Strings } from '../constants';
import { colors } from '../styles';
import { LatestOrderCardEnum } from '../types';

export enum FileTypeEnum {
  ORDER = 'Order',
  RETURN = 'Return',
}

export const getImportSource = (importSource: string, type: FileTypeEnum) => {
  let text = '';
  let textColor = '';
  switch (importSource?.toUpperCase()) {
    case LatestOrderCardEnum.UPLOAD:
      text = Strings.UPLOAD;
      textColor = colors['lightTheme'].metallicSunburst;
      break;
    case LatestOrderCardEnum.MANUAL:
      text = Strings.MANUAL;
      textColor = colors['lightTheme'].crayolaBlue;
      break;
    default:
      text = Strings.EMAIL;
      textColor = colors['lightTheme'].crayolaBlue;
  }
  return {
    color: textColor,
    text: `${text} ${type}`,
  };
};
