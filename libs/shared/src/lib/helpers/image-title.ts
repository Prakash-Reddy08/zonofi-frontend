export const imageTitle = (title: string, length = 2) => {
  return title?.substring(0, length).toUpperCase() ?? '';
};
