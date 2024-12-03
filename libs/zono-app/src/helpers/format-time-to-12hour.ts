import { isEmpty, isUndefined } from 'lodash';

export function formatTo12Hour(timeString: string) {
  if (isEmpty(timeString) || isUndefined(timeString)) {
    return 'N.A.';
  }
  if (timeString.includes('AM') || timeString.includes('PM')) {
    return timeString;
  }
  const [hours, minutes] = timeString.split(':');
  const hoursNum = parseInt(hours, 10);
  const ampm = hoursNum >= 12 ? 'PM' : 'AM';
  const formattedHours = hoursNum % 12 || 12;
  return `${formattedHours}:${minutes} ${ampm}`;
}
