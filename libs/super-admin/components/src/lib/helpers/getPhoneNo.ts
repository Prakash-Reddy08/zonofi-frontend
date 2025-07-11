export const getPhoneNo = (phone: string) => {
  return phone ? `+${phone.slice(0, 2)} ${phone.slice(2)}` : '-';
};
