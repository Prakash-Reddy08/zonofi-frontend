// eslint-disable-next-line @nx/enforce-module-boundaries
import { ValidationRule } from './function-types';
import { ValidationResult, InputErrorType } from '../types';

export const onlyDigits: ValidationRule = (
  value: string,
  error = InputErrorType.ONLY_DIGITS_ALLOWED
): ValidationResult => {
  const reg = /^\d+$/;
  const newValue = value.replace('$', '');
  if (reg.test(newValue)) {
    return { success: true };
  }
  return { success: false, error };
};

export const valueRequired: ValidationRule = (
  value: string,
  error = 'This is a mandatory field'
): ValidationResult => {
  if (value) return { success: true };
  return { success: false, error };
};

export const mobileNumberValidateWhileTyping: ValidationRule = (
  value: string,
  error = 'Please enter a valid 10 digit number'
): ValidationResult => {
  const reg = /^[6-9]\d{0,9}$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  } else {
    return { success: true };
  }
};

export const vechileValidateWhileTyping: ValidationRule = (
  value: string,
  error = 'Please enter a valid vechile number'
): ValidationResult => {
  const reg = /^[A-Z]{2}[0-9]{2}[A-Z]{2}[0-9]{4}$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  } else {
    return { success: true };
  }
};

export const pincodeValidateWhileTyping: ValidationRule = (
  value: string,
  error = 'Please enter a valid 6 digit number'
): ValidationResult => {
  const reg = /^[0-9]{0,6}$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  } else {
    return { success: true };
  }
};

export const mobileNumberValidate: ValidationRule = (
  value: string,
  error = 'Please enter a valid 10 digit number'
): ValidationResult => {
  const reg = /^[0-9]{10}$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  } else {
    return { success: true };
  }
};

export const validateGSTNumber: ValidationRule = (
  value: string,
  error = 'Please enter a valid gst number'
) => {
  const regex =
    /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/;
  const trimmedGSTNumber = value.replace(/\s/g, '');
  if (regex.test(trimmedGSTNumber)) {
    return { success: true };
  } else {
    return { success: false, error };
  }
};

export const bankAccountNumberValidate: ValidationRule = (
  value: string,
  error = 'Please enter a valid account number with minimum of 9 digits and maximum of 18 digits'
): ValidationResult => {
  const reg = /^[0-9]{9,18}$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  } else {
    return { success: true };
  }
};

export const bankIFSCValidate: ValidationRule = (
  value: string,
  error = 'Please enter a valid IFSC with 11 characters'
): ValidationResult => {
  const reg = /^[A-Z0-9]{11}$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  } else {
    return { success: true };
  }
};

export const UPIValidate: ValidationRule = (
  value: string,
  error = 'Please enter a valid UPI'
): ValidationResult => {
  const reg = '[\\w.+-]+\\@[\\w-]+(?!\\w*\\.[\\w]+)';
  if (new RegExp(`^${reg}$`).test(value) === false) {
    return { success: false, error };
  } else {
    return { success: true };
  }
};

export const amountValidate: ValidationRule = (
  value: string,
  error = 'Please enter valid amount'
): ValidationResult => {
  const reg = /^\d+\.?\d{0,2}$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  } else {
    return { success: true };
  }
};

export const nameValidate: ValidationRule = (
  value: string,
  error = 'Please enter valid name'
): ValidationResult => {
  const reg = /^[a-zA-Z. ]+$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  }
  return { success: true };
};

export const gstinValidate: ValidationRule = (
  value: string,
  error = 'Please enter valid gst number'
): ValidationResult => {
  const reg = /^[0-9]{2}[A-Za-z]{5}[0-9]{4}[A-Za-z][0-9][0-9A-Za-z][0-9]$/;
  if (value) {
    if (reg.test(value) === false) {
      return { success: false, error };
    }
  }
  return { success: true };
};

export const addressValidate: ValidationRule = (
  value: string,
  error = 'Please enter valid address'
): ValidationResult => {
  const reg = /^\w[\w .,/-]*\w$/;
  if (value) {
    if (reg.test(value) === false) {
      return { success: false, error };
    }
  }
  return { success: true };
};

export const emailValidate: ValidationRule = (
  value: string,
  error = 'Please enter valid email address'
): ValidationResult => {
  const reg = /^\w[\w.]*@\w[\w.]+[.][\w]+$/;
  if (value) {
    if (reg.test(value) === false) {
      return { success: false, error };
    }
  }
  return { success: true };
};

export const dateValidation: ValidationRule = (
  value: string,
  error = 'Please enter valid date'
): ValidationResult => {
  const reg =
    /^(((0[1-9])|([12][0-9])|(3[01]))\/((0[0-9])|(1[012]))\/((20[012]\d|19\d\d)|(1\d|2[0123])))$/;
  if (value) {
    if (reg.test(value) === false) {
      return { success: false, error };
    }
  }
  return { success: true };
};

export const chequeNumberValidate: ValidationRule = (
  value: string,
  error = 'Please enter a valid cheque number'
): ValidationResult => {
  const reg = /^[0-9]{6}$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  } else {
    return { success: true };
  }
};

export const minAmountValidate: ValidationRule = (
  value: string,
  error = 'Please enter minimum amount'
): ValidationResult => {
  if (parseFloat(value) <= 0) {
    return { success: false, error };
  } else {
    return { success: true };
  }
};

export const panNumberValidate: ValidationRule = (
  value: string,
  error = 'Please enter valid PAN Number'
): ValidationResult => {
  const reg = /^([a-zA-Z]){5}([0-9]){4}([a-zA-Z]){1}?$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  }
  return { success: true };
};

export const aadharNumberValidate: ValidationRule = (
  value: string,
  error = 'Please enter valid Aadhar Number'
): ValidationResult => {
  const reg = /^[2-9]{1}[0-9]{3}[0-9]{4}[0-9]{4}$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  }
  return { success: true };
};

export const pincodeValidate: ValidationRule = (
  value: string,
  error = 'Please enter a valid 6 digit number'
): ValidationResult => {
  const reg = /^[0-9]{6}$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  } else {
    return { success: true };
  }
};

export const textInputValidate: ValidationRule = (
  value: string,
  error = 'Please enter valid input text'
): ValidationResult => {
  const reg = /^[\w .,/&@()'-]*$/;
  if (value) {
    if (value.includes('<') || value.includes('>')) {
      return { success: false, error };
    } else if (reg.test(value) === false) {
      return { success: false, error };
    }
  }
  return { success: true };
};

export const formatPhoneNumber = (phoneNumber: string) => {
  phoneNumber = phoneNumber.toString();
  phoneNumber = phoneNumber.replace(/^0+/, '');

  const countryCode = phoneNumber.slice(0, 2);
  const restOfNumber = phoneNumber.slice(2);

  return `+${countryCode} ${restOfNumber}`;
};

export const formatDate = (inputDate: string | Date) => {
  const date = new Date(inputDate);
  return `${date.getDate().toString().padStart(2, '0')}/${(date.getMonth() + 1)
    .toString()
    .padStart(2, '0')}/${date.getFullYear()}`;
};
