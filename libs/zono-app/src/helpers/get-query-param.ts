export const getQueryParam = (url: string, param: string) => {
  const queryString = url.split('?')[1]; // Get the part after '?'
  if (!queryString) return null;
  const params = queryString.split('&'); // Split into key-value pairs
  params.forEach((p) => {
    const [key, value] = p.split('='); // Split key and value
    if (key === param) {
      return decodeURIComponent(value); // Return decoded value if keys match
    }
  });
  return null; // Return null if parameter is not found
};
