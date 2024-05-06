export const titleTruncate = (title: string, total: number) => {
  return title && title.length > total
    ? `${title.substring(0, total - 3)}...`
    : title;
};
