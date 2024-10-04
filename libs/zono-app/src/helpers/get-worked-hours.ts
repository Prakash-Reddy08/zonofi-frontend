export const getWorkedHours = (
  clockinTime: string,
  clockoutTime: string,
  timer: number
) => {
  const clockinArray = clockinTime?.split(':').map(Number);
  const clockoutArray = clockoutTime?.split(':').map(Number);
  let hours = 0,
    mins = 0,
    secs = 0;

  if (clockinTime && clockoutTime) {
    hours = clockoutArray[0] - clockinArray[0];
    mins = 60 - clockinArray?.[1] + clockoutArray?.[1];
    secs = 60 - clockinArray?.[2] + clockoutArray?.[2];
  }
  hours = hours + Math.floor(mins / 60);
  mins = (mins % 60) + Math.floor(secs / 60);
  secs = secs % 60;
  const tMins = Math.floor(timer / 60);
  const tHours = Math.floor(tMins / 360);
  const tSecs = secs % 60;

  hours = hours + tHours;
  mins = mins + tMins;
  secs = secs + tSecs;

  return {
    hours,
    mins,
    secs,
  };
};
