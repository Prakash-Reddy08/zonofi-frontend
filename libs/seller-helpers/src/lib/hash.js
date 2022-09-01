export const hash = (userName) => {
  //const H = 4;
  let total = 0;
  if (userName) {
    for (var i = 0; i < userName.length; i++) {
      total += total + userName.charCodeAt(i);
    }
    total = total % 11;
    return total;
  } else {
    return 0;
  }
};
