import { ValidationResult } from './interface';

export type ValidationRule = (
  value: string,
  error?: string
) => ValidationResult;
