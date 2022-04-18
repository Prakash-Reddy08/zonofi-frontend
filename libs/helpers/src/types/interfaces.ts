export interface ValidationResult {
    error?: string
    success: boolean
  }
  
  export interface InputValueResult {
    isValid: boolean
    result: ValidationResult[]
    value: string
  }
  
  export interface PaymentErrorBottomSheetModalRef {
    showBottomSheetModal: () => void
  }