export const convertIntTo4DigitStr = (num) => {
  const strNumber = `${num}`;
  const pad = '0000';
  const finalStringNum =
    pad.substring(0, pad.length - strNumber.length) + strNumber;
  return finalStringNum;
};
