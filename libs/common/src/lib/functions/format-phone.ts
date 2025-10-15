import { i18nService } from '@zonofi/i18n';
import { parsePhoneNumberFromString } from 'libphonenumber-js';

export const appendCountryCode = (mobile: string) => {
  if (mobile.length === 0) return '';
  const countryCode = i18nService.getCurrentDialCode();
  return `${countryCode}${mobile}`;
};

export const splitPhoneNumber = (
  mobile: string
): {
  phone: string;
  dialCode: string;
  countryCode: string;
} => {
  if (!mobile || mobile.length === 0)
    return {
      phone: '',
      dialCode: '',
      countryCode: '',
    };
  const cleaned = mobile.trim().replace(/^0+/, '');
  const phone = cleaned.startsWith('+') ? cleaned : `+${cleaned}`;
  const phoneNumber = parsePhoneNumberFromString(phone);

  if (phoneNumber && phoneNumber.country) {
    return {
      countryCode: phoneNumber.country,
      dialCode: `+${phoneNumber.countryCallingCode}`,
      phone: phoneNumber.nationalNumber,
    };
  }
  return {
    phone: '',
    dialCode: '',
    countryCode: '',
  };
};
