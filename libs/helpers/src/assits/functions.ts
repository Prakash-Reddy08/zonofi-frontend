import Strings from '../constants/strings';
import { BrowserType, SelectedUPIApp } from '../types/enum';
import { FormValue } from '../types/interfaces';

export const getValueFromKey = (key: string, formValues: FormValue[]) => {
  const value = formValues.find((value) => value.key === key);
  return value;
};

export const capitalizeFirstLetter = (str: string) => {
  return `${str[0].toUpperCase()}${str.slice(1)}`;
};

export const capitalizeOnlyFirstLetter = (str: string) => {
  return `${str[0].toUpperCase()}${str.slice(1).toLowerCase()}`;
};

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

export const getBrowserType = () => {
  let isMobileBrowser = false;
  if ('maxTouchPoints' in navigator) {
    isMobileBrowser = navigator.maxTouchPoints > 0;
  } else {
    var mQ = matchMedia('(pointer:coarse)');
    if (mQ && mQ.media === '(pointer:coarse)') {
      isMobileBrowser = !!mQ.matches;
    } else if ('orientation' in window) {
      isMobileBrowser = true;
    } else {
      var UA = navigator.userAgent;
      isMobileBrowser =
        /\b(BlackBerry|iPhone|IEMobile)\b/i.test(UA) ||
        /\b(Android|Windows Phone|iPad)\b/i.test(UA);
    }
  }
  if (isMobileBrowser) {
    return BrowserType.MOBILE;
  } else {
    return BrowserType.DESKTOP;
  }
};
