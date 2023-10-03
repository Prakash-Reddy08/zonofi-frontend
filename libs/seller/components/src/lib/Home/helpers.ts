import _ from 'lodash';
import moment from 'moment-timezone';
import {
  ClaimStatus,
  ClaimsVariants,
  HomeDateFilterOption,
  HomePaymentMode,
} from './types/enum';

export const DateSelectionOptionsArray = [
  {
    label: HomeDateFilterOption.Today,
    dateTime: {
      startDate: moment().format('DD/MM/YYYY'),
      endDate: moment().format('DD/MM/YYYY'),
    },
  },
  {
    label: HomeDateFilterOption.Yesterday,
    dateTime: {
      startDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
      endDate: moment().subtract(1, 'days').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: HomeDateFilterOption.This_Week,
    dateTime: {
      startDate: moment().startOf('week').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('week').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: HomeDateFilterOption.This_Month,
    dateTime: {
      startDate: moment().startOf('month').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('month').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: HomeDateFilterOption.This_Quarter,
    dateTime: {
      startDate: moment().startOf('quarter').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('quarter').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: HomeDateFilterOption.This_Year,
    dateTime: {
      startDate: moment().startOf('year').format('DD/MM/YYYY').toString(),
      endDate: moment().endOf('year').format('DD/MM/YYYY').toString(),
    },
  },
  {
    label: HomeDateFilterOption.Date_Range,
    dateTime: {
      startDate: null,
      endDate: null,
    },
  },
];
export const getFiscalDates = (date = moment()) => {
  let thisFiscalStart = '';
  let thisFiscalEnd = '';
  if (date.quarter() >= 2) {
    thisFiscalStart = date.month('April').startOf('month').format('YYYY-MM-DD');
    thisFiscalEnd = date
      .add(1, 'year')
      .month('March')
      .endOf('month')
      .format('YYYY-MM-DD');
  } else {
    thisFiscalStart = date
      .subtract(1, 'year')
      .month('April')
      .startOf('month')
      .format('YYYY-MM-DD');
    thisFiscalEnd = date.month('March').endOf('month').format('YYYY-MM-DD');
  }
  return { thisFiscalStart, thisFiscalEnd };
};
export const getClaimType = (type: string, irn: string) => {
  switch (type) {
    case ClaimStatus.INITIATED:
      return ClaimsVariants.INITIATED;
    case ClaimStatus.DRAFT:
      return ClaimsVariants.DRAFT;
    case ClaimStatus.SUBMITTED:
    case ClaimStatus.SubmittedByCustomer:
      return ClaimsVariants.SUBMITTED;
    case ClaimStatus.ABI_APPROVED:
      return !_.isNull(irn)
        ? ClaimsVariants.EINVOICE_GENERATED
        : ClaimsVariants.ABI_APPROVED;
    case ClaimStatus.ABI_REJECTED:
      return ClaimsVariants.ABI_REJECTED;
    case ClaimStatus.FT_APPROVED:
      return ClaimsVariants.FT_APPROVED;
    case ClaimStatus.FT_REJECTED:
      return ClaimsVariants.FT_REJECTED;
    case ClaimStatus.CREDIT_NOTE_GEN:
      return ClaimsVariants.CREDIT_NOTE_GEN;
    case ClaimStatus.RE_FINAILIZED:
      return ClaimsVariants.RE_FINAILIZED;
    default:
      return ClaimsVariants.SUBMITTED;
  }
};

export const getPaymentMode = (paymentMode: string) => {
  const keys = Object.keys(HomePaymentMode).filter(
    (x) => HomePaymentMode[x] === paymentMode
  );
  return keys.length > 0
    ? keys[0]
        ?.split('_')
        .map((x) => {
          return `${x.charAt(0).toUpperCase()}${x.slice(1).toLowerCase()}`;
        })
        .join(' ')
    : null;
};
export const toTitleCase = (text: string) => {
  const formattedText = text
    ?.split(/[ -]+/)
    ?.map(
      (x) =>
        x.charAt(0).toLocaleUpperCase() + x.substring(1).toLocaleLowerCase()
    )
    ?.join(' ');
  return formattedText;
};

export interface FontSizes {
  xl: number;
  lg: number;
  md: number;
  sm: number;
  xs: number;
}

export const defaultFontSizes: FontSizes = {
  xl: 28,
  lg: 24,
  md: 20,
  sm: 18,
  xs: 16,
};

export function handleResize() {
  const initVal: FontSizes = {
    xl: 0,
    lg: 0,
    md: 0,
    sm: 0,
    xs: 0,
  };
  const adjustedFontSizes = (diff: number) =>
    Object.keys(defaultFontSizes).reduce<FontSizes>((acc, key) => {
      acc[key] = defaultFontSizes[key] - diff;
      return acc;
    }, initVal);

  if (window.innerWidth >= 1900) {
    return defaultFontSizes;
  } else if (window.innerWidth < 1900 && window.innerWidth >= 1750) {
    return adjustedFontSizes(2);
  } else if (window.innerWidth < 1750 && window.innerWidth >= 1550) {
    return adjustedFontSizes(3);
  } else if (window.innerWidth < 1550 && window.innerWidth >= 1300) {
    return adjustedFontSizes(4);
  } else {
    return adjustedFontSizes(5);
  }
}
