import { InputValueResult, ValidationResult } from '../types/interfaces';

export type ValidationRule = (value: string) => ValidationResult;

export type RunValidations = () => InputValueResult;
