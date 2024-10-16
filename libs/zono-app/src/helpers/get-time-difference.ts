import moment from 'moment';

export function getTimeDifference(orderDate: string): string {
  const now = moment();
  const orderMoment = moment(orderDate);
  const diffInMinutes = now.diff(orderMoment, 'minutes');
  const diffInHours = now.diff(orderMoment, 'hours');
  const diffInDays = now.diff(orderMoment, 'days');
  const diffInWeeks = now.diff(orderMoment, 'weeks');
  const diffInMonths = now.diff(orderMoment, 'months');
  const diffInYears = now.diff(orderMoment, 'years');

  if (diffInMinutes < 60) {
    return `${diffInMinutes}m`;
  } else if (diffInHours < 24) {
    return `${diffInHours}hr${diffInHours > 1 ? 's' : ''}`;
  } else {
    return '';
  }
  //   else if (diffInDays < 7) {
  //     return `${diffInDays} day${diffInDays > 1 ? 's' : ''}`;
  //   } else if (diffInWeeks < 4) {
  //     return `${diffInWeeks} week${diffInWeeks > 1 ? 's' : ''}`;
  //   } else if (diffInMonths < 12) {
  //     return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''}`;
  //   } else {
  //     return `${diffInYears} year${diffInYears > 1 ? 's' : ''}`;
  //   }
}
