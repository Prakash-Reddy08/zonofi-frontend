import _ from 'lodash';

export const areNil = (args: any[]) => {
  return _.some(args, (val) => _.isNil(val));
};
