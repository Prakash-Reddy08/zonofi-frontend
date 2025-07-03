export const parseDate = (dateString: string) => {
  for (const format of dateFormats) {
    const date = moment(dateString, format, true);
    if (date.isValid()) {
      return date;
    }
  }
  return moment(dateString);
};
