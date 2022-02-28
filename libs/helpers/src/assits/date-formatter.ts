export const formatDate = (inputDate: Date) => {
    const months: { [key: number]: string } = {
      0: 'Jan',
      1: 'Feb',
      2: 'Mar',
      3: 'Apr',
      4: 'May',
      5: 'Jun',
      6: 'Jul',
      7: 'Aug',
      8: 'Sep',
      9: 'Oct',
      10: 'Nov',
      11: 'Dec',
    };
    const d = new Date(inputDate);
    const year = d.getFullYear()?.toString()?.substring(2, 4);
    const date = d.getDate();
    const monthIndex = d.getMonth();
    const monthName = months[monthIndex];
    const formatted = `${date} ${monthName} ${year}`;
    return formatted.toString();
  };
  