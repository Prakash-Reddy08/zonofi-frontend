import { i18nService } from '@zonofi/i18n';
import {
  parsePhoneNumberFromString,
  CountryCode,
  validatePhoneNumberLength,
} from 'libphonenumber-js/mobile';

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

export const updatePhoneNumberWithCountryCode = (mobile: string): string => {
  const phoneNumber = splitPhoneNumber(mobile);
  return appendCountryCode(phoneNumber.phone);
};

export const isPhoneNumberValid = (mobile: string, code: string) => {
  const validation = validatePhoneNumberLength(mobile, code as CountryCode);
  return validation === undefined;
};
