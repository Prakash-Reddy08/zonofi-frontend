export const imageTitle = (title, length = 1) => {
  return title?.substring(0, length).toUpperCase() ?? '';
};
