import {
  ValidationResult,
  ValidationRule,
  InputErrorType,
} from '@zonofi/helpers';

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

export const distributorName: ValidationRule = (
  value: string,
  error = 'Please enter distributor name with 30 characters'
): ValidationResult => {
  const reg = /^[a-zA-Z0-9]{20}$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  } else {
    return { success: true };
  }
};

export const validateGSTIN: ValidationRule = (
  value: string,
  error = 'Please enter valid GSTIN with 16 characters'
): ValidationResult => {
  const reg = /^[A-Z0-9]{16}$/;
  if (reg.test(value) === false) {
    return { success: false, error };
  } else {
    return { success: true };
  }
};
