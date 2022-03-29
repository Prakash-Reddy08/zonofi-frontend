import _ from 'lodash';

const divisors = {
  days: 86400000,
};

export const formatDueDays = (inputDate: string) => {
  const currentDate = new Date();
  if (inputDate) {
    let difference = new Date(inputDate).getTime() - currentDate.getTime();
    if (difference > 0) {
      const diff = _.ceil(difference / divisors.days);
      if (diff === 1) return 'Due Today';
      if (diff === 2) return 'Due Tomorrow';
      return `Due in ${diff - 1} days`;
    } else {
      difference = currentDate.getTime() - new Date(inputDate).getTime();
      const diff = _.ceil(difference / divisors.days);
      if (diff === 1) return 'Due from 1 day';
      return `Due from ${diff -1} days`;
    }
  }
  return;
};

export const getDaysDifference = (date1?: string, date2?: string) => {
  if (date1 && date2) {
    const diffInMs = new Date(date1).getTime() - new Date(date2).getTime();
    const dateDiff = diffInMs / divisors.days;
    return dateDiff;
  }
  return;
};

export const formatDate = (inputDate: string) => {
  if(inputDate){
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
  }else
    return;
};
