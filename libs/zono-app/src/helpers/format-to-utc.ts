export const convertToUTC = (paymentDate: string, paymentTime: string) => {
  const [time, modifier] = paymentTime.split(' ');
  let [hours, minutes] = time.split(':');

  if (modifier === 'PM' && hours !== '12') {
    hours = (parseInt(hours, 10) + 12).toString();
  } else if (modifier === 'AM' && hours === '12') {
    hours = '00';
  }

  const dateTimeString = `${paymentDate.split('T')[0]}T${hours}:${minutes}:00`;

  const utcDate = new Date(dateTimeString).toISOString();
  return utcDate;
};
