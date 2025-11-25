export const sanitizePayload = (data: any) => {
  if (!data || typeof data !== 'object') return data;

  const result: any = Array.isArray(data) ? [] : {};

  for (const key in data) {
    const value = data[key];
    if (value === 'N.A' || value === 'N.A.' || value === 'N/A') {
      result[key] = '';
    } else if (typeof value === 'object') {
      result[key] = sanitizePayload(value);
    } else {
      result[key] = value;
    }
  }

  return result;
};
