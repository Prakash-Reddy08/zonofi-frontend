import { ValidationResult, ValidationRule, InputErrorType } from "@zonofi/helpers"

export const onlyDigits: ValidationRule = (
    value: string,
    error = InputErrorType.ONLY_DIGITS_ALLOWED
  ): ValidationResult => {
    const reg = /^\d+$/
    const newValue = value.replace('$', '')
    if (reg.test(newValue)) {
      return { success: true }
    }
    return { success: false, error }
  }