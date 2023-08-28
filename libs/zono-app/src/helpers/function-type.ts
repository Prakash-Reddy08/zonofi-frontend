import { InputValueResult, ValidationResult } from '../types';

export type ValidationRule = (value: string) => ValidationResult;

export type RunValidations = () => InputValueResult;
