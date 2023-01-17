import { ValidationResult } from './validation-rules';

export interface InputValueResult {
  isValid: boolean;
  result: ValidationResult[];
  value: string;
}

export type ValidationRule = (value: string) => ValidationResult;

export type RunValidations = () => InputValueResult;
