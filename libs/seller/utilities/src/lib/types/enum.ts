export enum SellerButtonVariants {
  PLAIN = 'plain',
  GRADIENT = 'gradient',
}

export enum StatusVariants {
  ERROR = 'error',
  SUCCESS = 'success',
  WARNING = 'warning',
}

export enum DueCustomerSegments {
  MORETHAN21 = '>21',
  BETWEEN15AND21 = '15-21',
  BETWEEN8AND15 = '8-14',
  BETWEEN1AND7 = '1-7',
}

export enum PaymentMode {
  credit_card = 'credit_card',
  net_banking = 'net_banking',
  upi = 'upi',
  wallet = 'wallet',
  none = 'none',
}
