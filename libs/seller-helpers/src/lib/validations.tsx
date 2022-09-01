import { stateOptions } from '../Constants/SelectOptions';

export const isValidName = (str) => str.length > 3;
export const isValidPhone = (str) => str.length === 10;
export const isValidEmail = (str) =>
  str.match(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/);
export const isValidGST = (str) =>
  str.match(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/);
export const isValidPostcode = (str) => str.match(/^[1-9]{1}[0-9]{5}$/);
export const isValidState = (str) => stateOptions.indexOf(str) !== -1;
export const isJSON = (text) => {
  if (typeof text !== 'string') {
    return false;
  }
  try {
    JSON.parse(text);
    return true;
  } catch (error) {
    return false;
  }
};
