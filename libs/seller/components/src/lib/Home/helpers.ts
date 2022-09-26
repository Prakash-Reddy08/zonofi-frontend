import moment from 'moment-timezone';
import { HomeDateFilterOption, PaymentModeHome } from './types/enum';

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

export const getPaymentMode = (paymentMode: string) => {
  let keys = Object.keys(PaymentModeHome).filter(
    (x) => PaymentModeHome[x] === paymentMode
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
