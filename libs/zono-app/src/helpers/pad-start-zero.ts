export const padStartZero = (number: number): string => {
  if (number >= 1 && number <= 9) {
    return '0' + number;
  } else {
    return number?.toString();
  }
};
