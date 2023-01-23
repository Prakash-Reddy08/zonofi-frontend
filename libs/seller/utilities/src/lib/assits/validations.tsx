export const isValidName = (str: string | any[]) => str.length > 3;
export const isValidPhone = (str: string | any[]) => str.length === 10;
export const isValidEmail = (str: string) =>
  str.match(/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/);
export const isValidGST = (str: string) =>
  str.match(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/);
export const isValidPostcode = (str: string) => str.match(/^[1-9]{1}[0-9]{5}$/);
export const isJSON = (text: string) => {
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
