// eslint-disable-next-line @nx/enforce-module-boundaries

import { InputErrorType, ValidationResult } from '../types';
import { ValidationRule } from './function-type';

export const onlyDigits: ValidationRule = (
  value: string,
  error = 'Please enter valid number'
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

export const emailOrMobileValueRequired: ValidationRule = (
  value: string,
  error = 'This is a mandatory field.\n Please enter a valid email id or 10 digit mobile number.'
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

export const emailOrMobileValidate: ValidationRule = (
  value: string,
  error = 'Invalid mobile number / email Id'
): ValidationResult => {
  const emailReg = /^\w[\w.]*@\w[\w.]+[.][\w]+$/;
  const mobileReg = /^[0-9]{10}$/;
  if (value) {
    if (!emailReg.test(value) && !mobileReg.test(value)) {
      return { success: false, error };
    }
  }
  return { success: true };
};

export const alphaNumericValidate: ValidationRule = (
  value: string,
  error = 'Value should be alpha numberic'
): ValidationResult => {
  const reg = /^[a-zA-Z][a-zA-Z0-9 ]*$/;

  if (value) {
    if (reg.test(value) === false) {
      return { success: false, error };
    }
  }
  return { success: true };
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

export const nameLenValidation: ValidationRule = (
  value: string,
  error = 'Name must have at least 3 letters'
): ValidationResult => {
  if (value && value.length >= 3) return { success: true };
  return { success: false, error };
};

export const dateValidation: ValidationRule = (
  value: string,
  error = 'Date must be in the format DD/MM/YYYY'
): ValidationResult => {
  const datePattern = /^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[0-2])\/\d{4}$/;

  if (datePattern.test(value)) return { success: true };
  return { success: false, error };
};

export const pinCodeValidation: ValidationRule = (
  value: string,
  error = 'Pin code must have 6 number'
): ValidationResult => {
  if (value && value.length >= 6) return { success: true };
  return { success: false, error };
};
