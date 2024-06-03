export type ModalMode = 'confirm' | 'reject';

export const WarningModalData: Record<
  ModalMode,
  { heading: string; content: string; actionType: string }
> = {
  confirm: {
    heading: 'Confirm Payment',
    content:
      'Are you sure, you want to confirm payment? This action cannot be undone.',
    actionType: 'confirmPaymentReceived',
  },
  reject: {
    heading: 'Reject Payment',
    content:
      'Are you sure, you want to reject payment? This action cannot be undone.',
    actionType: 'paymentNotReceived',
  },
};
