import React from 'react';
import { PaymentStatus } from '../types/enums';

export const getApiPaymentStatusForStatus = (status: string) => {
  switch (status) {
    case PaymentStatus.SuccessFull:
      return 'PAID';
    case PaymentStatus.UnSucessFull:
      return 'FAIL';
    case PaymentStatus.Pending:
      return 'PENDING';
    default:
      break;
  }
};

export const getLocalStatusFromApiCodes = (apiCodes: string) => {
  switch (apiCodes) {
    case 'PAID':
      return PaymentStatus.SuccessFull;
    case 'FAIL':
      return PaymentStatus.UnSucessFull;
    case 'PENDING':
      return PaymentStatus.Pending;
    default:
      break;
  }
};
