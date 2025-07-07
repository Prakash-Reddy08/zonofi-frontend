import { ValidationResult, ValidationRule } from '../types';
import { REGEX } from '../constants';
import { ERROR_MESSAGES } from '@zonofi/common';

const onValidate = (
  text: string,
  regex: RegExp,
  error: string
): ValidationResult => {
  if (!text) return { success: true };
  if (regex.test(text.trim())) return { success: true };
  return { success: false, error };
};

export const pincodeValidate: ValidationRule = (
  value: string
): ValidationResult => {
  return onValidate(value, REGEX.PINCODE, ERROR_MESSAGES.PINCODE);
};
