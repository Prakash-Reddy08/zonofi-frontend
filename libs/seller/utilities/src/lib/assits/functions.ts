import _ from 'lodash';

export const areNil = (args: any[]) => {
  return _.some(args, (val) => _.isNil(val));
};

export const hash = (text: string, size: number) => {
  let total = 0;
  if (text) {
    for (var i = 0; i < text.length; i++) {
      total += total + text.charCodeAt(i);
    }
    total = total % size;
    return total;
  } else {
    return 0;
  }
};
