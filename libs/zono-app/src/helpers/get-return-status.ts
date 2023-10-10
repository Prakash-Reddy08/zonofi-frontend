import _ from 'lodash';
import { Strings } from '../constants';
import { colors } from '../styles';
import { ReturnStatusEnum } from '../types';

export const getReturnStatus = (status: string) => {
  switch (status?.toUpperCase()) {
    case ReturnStatusEnum.SUBMITTED:
      return Strings.SUBMITTED;
    case ReturnStatusEnum.APPROVED:
      return Strings.APPROVED_BY_CFA;
    case ReturnStatusEnum.INREVIEW:
      return Strings.INREVIEW;
    case ReturnStatusEnum.DRAFT:
      return Strings.DRAFT;
    default:
      return _.startCase(_.camelCase(status?.replace(/_/g, ' ')));
  }
};

export const getReturnStyle = (status: string) => {
  switch (status?.toUpperCase()) {
    case ReturnStatusEnum.SUBMITTED:
    case ReturnStatusEnum.APPROVED:
      return {
        backgroundColor: colors['lightTheme'].mediumAquamarineOpacity10,
        text: colors['lightTheme'].munsellGreen,
      };
    case ReturnStatusEnum.INREVIEW:
      return {
        backgroundColor: colors['lightTheme'].tangerineOpacity10,
        text: colors['lightTheme'].tangerine,
      };
    case ReturnStatusEnum.DRAFT:
      return {
        backgroundColor: colors['lightTheme'].grey25Opacity,
        text: colors['lightTheme'].grey,
      };
    default:
      return {
        backgroundColor: colors['lightTheme'].grey25Opacity,
        text: colors['lightTheme'].grey,
      };
  }
};
