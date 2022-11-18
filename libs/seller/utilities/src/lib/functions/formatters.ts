export const convertIntTo2DigitStr = (num: number) => {
  const strNumber = `${num}`;
  const pad = '00';
  const finalStringNum =
    pad.substring(0, pad.length - strNumber.length) + strNumber;
  return finalStringNum;
};
