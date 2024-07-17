export const timeDiffIs24Hrs = (timestamp: string) => {
  const dateTime = new Date(parseInt(timestamp) / 10000).getTime();
  const currentDate = new Date().getTime();
  const timeDifference = Math.abs(currentDate - dateTime);
  const millisecondsIn24Hours = 24 * 60 * 60 * 1000;
  const is24HoursDifference = timeDifference === millisecondsIn24Hours;
  return is24HoursDifference;
};
