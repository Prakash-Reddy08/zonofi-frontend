import {
  digitCounts,
  i18nService,
  mobileNumberDigitsLimits,
} from '@zonofi/i18n';
import {
  parsePhoneNumberFromString,
  CountryCode,
} from 'libphonenumber-js/mobile';
import { isValidPhoneNumber } from 'libphonenumber-js';

export const appendCountryCode = (mobile: string): string => {
  if (mobile.length === 0) return '';
  const countryCode = i18nService.getCurrentDialCode();
  return `${countryCode}${mobile}`;
};

interface PhoneNumberMetadata {
  phone: string;
  dialCode?: string;
  countryCode?: string;
}

export const splitPhoneNumber = (mobile: string): PhoneNumberMetadata => {
  if (!mobile || mobile.trim().length === 0) return { phone: '' };
  const cleaned = mobile.trim().replace(/^0+/, '');
  const phone = cleaned.startsWith('+') ? cleaned : `+${cleaned}`;
  const phoneNumber = parsePhoneNumberFromString(phone);

  if (phoneNumber) {
    return {
      countryCode: phoneNumber.country,
      dialCode: `+${phoneNumber.countryCallingCode}`,
      phone: phoneNumber.nationalNumber,
    };
  }
  return { phone: phone.slice(1) };
};

export const isPhoneNumberValid = (
  mobileNumber: string,
  countryCode: string
) => {
  const digits = mobileNumber.replace(/\D/g, '');

  return (
    digits.trim().length >= mobileNumberDigitsLimits[countryCode][0] &&
    digits.trim().length <= mobileNumberDigitsLimits[countryCode][1]
  );
};

export const getPhoneMaxLength = (fallback = 15): number => {
  const countryCode = i18nService.getCurrentCountryCode()?.toUpperCase();
  return mobileNumberDigitsLimits[countryCode][1] ?? fallback;
};

export const getPhoneMaxLength = (fallback = 15): number => {
  const countryCode = i18nService.getCurrentCountryCode()?.toUpperCase();
  return digitCounts[countryCode] ?? fallback;
};
