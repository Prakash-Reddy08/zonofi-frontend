import { InputValueResult, ValidationResult } from '@zonofi/zono-money-helpers';

export type ValidationRule = (value: string) => ValidationResult;

export type RunValidations = () => InputValueResult;
