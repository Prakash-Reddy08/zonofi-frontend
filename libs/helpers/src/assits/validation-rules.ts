// eslint-disable-next-line @nrwl/nx/enforce-module-boundaries
import {
  ValidationResult,
  ValidationRule,
  InputErrorType,
} from '@zonofi/helpers';
import { getSelectedCustomerInfo, store } from '@zonofi/store';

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
  error = InputErrorType.VALUE_REQUIRED
): ValidationResult => {
  if (value) return { success: true };
  return { success: false, error };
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
  const dateTimeReg =
    /^(((0[1-9])|([12][0-9])|(3[01]))\/((0[0-9])|(1[012]))\/((20[012]\d|19\d\d)|(1\d|4[0123])) ([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9])$/;

  const dateReg =
    /^(((0[1-9])|([12][0-9])|(3[01]))\/((0[0-9])|(1[012]))\/((20[012]\d|19\d\d)|(1\d|2[0123])))$/;

  if (value) {
    if (dateReg.test(value) || dateTimeReg.test(value)) {
      return { success: true };
    }
  }
  return { success: false, error };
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

export const overDueAmountValidate: ValidationRule = (
  value: string,
  error = 'Please enter a amount less than overdue amount'
): ValidationResult => {
  const customerInfo = getSelectedCustomerInfo(store.getState());
  const overDueAmount = customerInfo ? customerInfo?.overdueAmount : 0;
  if (parseFloat(value) > overDueAmount) {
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
