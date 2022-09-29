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
export const getFiscalDates = () => {
  let thisFiscalStart = '';
  let thisFiscalEnd = '';
  if (moment().quarter() >= 2) {
    thisFiscalStart = moment()
      .month('April')
      .startOf('month')
      .format('YYYY-MM-DD');
    thisFiscalEnd = moment()
      .add(1, 'year')
      .month('March')
      .endOf('month')
      .format('YYYY-MM-DD');
  } else {
    thisFiscalStart = moment()
      .subtract(1, 'year')
      .month('April')
      .startOf('month')
      .format('YYYY-MM-DD');
    thisFiscalEnd = moment().month('March').endOf('month').format('YYYY-MM-DD');
  }
  return { thisFiscalStart, thisFiscalEnd };
};
export const getClaimType = (type: string, irn: String) => {
  switch (type) {
    case ClaimStatus.INITIATED:
      return ClaimsVariants.INITIATED;
    case ClaimStatus.DRAFT:
      return ClaimsVariants.DRAFT;
    case ClaimStatus.SUBMITTED:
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
      return null;
  }
};

export const getPaymentMode = (paymentMode: string) => {
  let keys = Object.keys(HomePaymentMode).filter(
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

export const getFiscalDates = () => {
  let thisFiscalStart = '';
  let thisFiscalEnd = '';
  if (moment().quarter() >= 2) {
    thisFiscalStart = moment()
      .month('April')
      .startOf('month')
      .format('YYYY-MM-DD');
    thisFiscalEnd = moment()
      .add(1, 'year')
      .month('March')
      .endOf('month')
      .format('YYYY-MM-DD');
  } else {
    thisFiscalStart = moment()
      .subtract(1, 'year')
      .month('April')
      .startOf('month')
      .format('YYYY-MM-DD');
    thisFiscalEnd = moment().month('March').endOf('month').format('YYYY-MM-DD');
  }
  return { thisFiscalStart, thisFiscalEnd };
};
