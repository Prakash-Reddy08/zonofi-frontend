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

  export const valueRequired: ValidationRule = (
    value: string,
    error = InputErrorType.VALUE_REQUIRED
  ): ValidationResult => {
    if (value) return { success: true }
    return { success: false, error }
  }

  export const mobileNumberValidate: ValidationRule = (
    value: string,
    error = 'Please enter a valid 10 digit number'
  ): ValidationResult => {
    const reg = /^[0-9]{10}$/
    if (reg.test(value) === false) {
      return { success: false, error }
    } else {
      return { success: true }
    }
  }