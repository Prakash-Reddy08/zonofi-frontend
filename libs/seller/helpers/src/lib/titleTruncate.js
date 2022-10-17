export const titleTruncate = (title, total) => {
  return title && title.length > total
    ? `${title.substring(0, total - 3)}...`
    : title;
};
