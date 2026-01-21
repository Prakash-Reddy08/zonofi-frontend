import { DispatchStatus } from '@zonofi/seller-rtk-store';
import { Strings } from '../../locales';
import { colors } from '../../styles';

export const getDispatchStatusName = (status: string) => {
  switch (status) {
    case DispatchStatus.DELIVERED:
      return Strings.DELIVERED;
    case DispatchStatus.DISPATCHED:
      return Strings.DISPATCHED;
    default:
      return '';
  }
};

export const getDispatchStatus = (status: string) => {
  switch (status) {
    case DispatchStatus.DELIVERED:
      return {
        color: colors['lightTheme'].limeGreen,
        text: getDispatchStatusName(status),
        background: colors['lightTheme'].honeyDew,
      };
    case DispatchStatus.DISPATCHED:
      return {
        color: colors['lightTheme'].cyanCobaltBlue,
        text: getDispatchStatusName(status),
        background: colors['lightTheme'].cyanLight,
      };
    default:
      return {
        color: colors['lightTheme'].cherryRed,
        text: Strings.NOT_AVAILABLE,
        background: colors['lightTheme'].cherryRedOpacity10,
      };
  }
};
