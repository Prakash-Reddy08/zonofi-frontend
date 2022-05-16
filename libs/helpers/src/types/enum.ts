export enum InputErrorType {
  ONLY_DIGITS_ALLOWED = 'ONLY_DIGITS_ALLOWED',
  NO_SPECIAL_CHARACTERS = 'NO_SPECIAL_CHARACTERS',
  VALID_MOBILE_NUMBER = 'VALID_MOBILE_NUMBER',
  VALUE_REQUIRED = 'VALUE_REQUIRED',
}

export enum InputKeyboardType {
  TEXT = 'default',
  NUMBER = 'numeric',
  EMAIL = 'email-address',
  PHONE = 'phone-pad',
}

export enum ErrorVariants {
  DANGER = 'DANGER',
  SUCCESS = 'SUCCESS',
  WARNING = 'WARNING',
}

export enum PaymentRequestStatusEnum {
  PENDING = 'P',
  FAILED = 'F',
  SUCCESS = 'S',
  CANCELLED = 'C',
}

  export enum OtpStatus {
      INCORRECT_OTP = 'INCORRECT OTP',
      WARNING_OTP = 'OTP ATTEMPTS',
      OTP_RESENT = 'OTP RESENT'
  }

  export enum PaymentMode {
      UPI = 'upi',
      NET_BANKING = 'net_banking',
      CREDIT_CARD = 'credit_card'
 }

export enum RewardEntity {
  COINS = 'COINS',
  CASHBACK = 'CASHBACK'
}

