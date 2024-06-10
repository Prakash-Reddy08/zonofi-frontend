import { InputValueResult, ValidationResult } from '@zonofi/seller-rtk-store';

export type ValidationRule = (value: string) => ValidationResult;

export type RunValidations = () => InputValueResult;
