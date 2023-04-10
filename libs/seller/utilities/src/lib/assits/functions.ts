import _ from 'lodash';

export const areNil = (args: any[]) => {
  return _.some(args, (val) => _.isNil(val));
};

export const imageTitle = (title: string, length = 1) => {
  return title?.substring(0, length).toUpperCase() ?? '';
};
