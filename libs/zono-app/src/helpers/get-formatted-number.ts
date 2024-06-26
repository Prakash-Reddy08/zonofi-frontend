export const getFormattedNumber = (val: number): string => {
  if (val > 0 && val < 10) {
    return `0${val}`;
  }
  return val?.toString();
};
