export const sanitizeValue = (value: string | number | undefined) => {
  if (value === undefined || value === 'undefined') return '';
  if (typeof value === 'number') return String(value);
  return value;
};
