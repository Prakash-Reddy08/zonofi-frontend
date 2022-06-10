import Strings from '../constants/strings';
import { SelectedUPIApp } from '../types/enum';
import { FormValue } from '../types/interfaces';

export const getValueFromKey = (key: string, formValues: FormValue[]) => {
  const value = formValues.find((value) => value.key === key);
  return value;
};

export const capitalizeFirstLetter = (str:string) => {
  return `${str[0].toUpperCase()}${str.slice(1)}`
}

export const capitalizeOnlyFirstLetter = (str:string) => {
  return `${str[0].toUpperCase()}${str.slice(1).toLowerCase()}`
}

export const getUPIAppString = (app: SelectedUPIApp | undefined) => {
  let upiApp = '';
  switch (app) {
    case SelectedUPIApp.GPAY:
      upiApp = capitalizeOnlyFirstLetter(Strings.GPAY);
      break;
    case SelectedUPIApp.PAYTM:
      upiApp = capitalizeOnlyFirstLetter(Strings.PAYTM);
      break;
    case SelectedUPIApp.PHONEPE:
      upiApp = capitalizeOnlyFirstLetter(Strings.PHONEPE);
      break;
    default:
      upiApp = '';
      break;
  }
  return upiApp;
};

export const isUpiAppCheck = (app: SelectedUPIApp | undefined) => {
  if (app) {
    if (app === SelectedUPIApp.OTHERS) {
      return false;
    } else {
      return true;
    }
  } else {
    return false;
  }
};