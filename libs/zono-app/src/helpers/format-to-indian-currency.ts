export const formatToIndianCurrency = (num: number | string) => {
  let numStr = num as string;

  if (typeof num === 'number') {
    numStr = num.toString();
  }

  // Remove existing commas and non-numeric characters
  numStr = numStr?.replace(/,/g, '').replace(/[^0-9.]/g, '');

  const [integerPart, decimalPart] = numStr?.split('.');

  let lastThree = integerPart.slice(-3);
  let otherNumbers = integerPart.slice(0, -3);

  if (otherNumbers !== '') {
    lastThree = ',' + lastThree;
  }

  let formattedNumber =
    otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + lastThree;

  if (decimalPart) {
    formattedNumber += '.' + decimalPart.slice(0, 2); // Limit to 2 decimal places
  }

  return formattedNumber;
};

export const cleanCurrencyString = (currencyString: string): number => {
  const cleanedString = currencyString.replace(/[^0-9.-]/g, '');
  return parseFloat(cleanedString);
};
