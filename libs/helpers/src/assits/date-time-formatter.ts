export const padTo2Digits = (num: number) => {
  return num.toString().padStart(2, '0');
};
export const formatDateTime = (date: string) => {
  const d = new Date(date);
  const hours = d.getHours();
  const minutes = d.getMinutes();
  const ampm = hours >= 12 ? 'PM' : 'AM';
  const hour = hours % 12;
  const time = hour ? hour : 12;
  const minute = minutes < 10 ? '0' + minutes : minutes;
  return (
    [
      padTo2Digits(d.getDate()),
      padTo2Digits(d.getMonth() + 1),
      padTo2Digits(d.getFullYear()).toString().slice(-2),
    ].join('.') +
    ', ' +
    [time, minute].join(':') +
    ' ' +
    ampm
  );
};
