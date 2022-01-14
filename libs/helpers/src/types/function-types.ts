import { InputValueResult,ValidationResult } from "@zonofi/helpers"

export type ValidationRule = (value: string) => ValidationResult

export type RunValidations = () => InputValueResult