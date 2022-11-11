import { InputValueResult, ValidationResult } from '../../lib';

export type ValidationRule = (value: string) => ValidationResult;

export type RunValidations = () => InputValueResult;
