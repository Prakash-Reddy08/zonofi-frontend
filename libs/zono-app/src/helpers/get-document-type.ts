export const getDocType = (type: string) => {
  switch (type) {
    case 'INV':
      return 'Purchase Invoice';
    case 'PYMNT':
      return 'Payment Transaction';
    case 'CN':
      return 'Credit Note';
    case 'DN':
      return 'Debit Note';
    case 'COB':
      return 'Credit Opening Balance';
    case 'DOB':
      return 'Debit Opening Balance';
    default:
      return '';
  }
};
