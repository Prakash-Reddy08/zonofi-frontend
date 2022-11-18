export const imageTitle = (title: string, length = 1) => {
  return title?.substring(0, length).toUpperCase() ?? '';
};
