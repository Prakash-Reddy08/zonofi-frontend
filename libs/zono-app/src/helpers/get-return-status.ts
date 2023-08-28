import { Strings } from '../constants';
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
      return status;
  }
};
