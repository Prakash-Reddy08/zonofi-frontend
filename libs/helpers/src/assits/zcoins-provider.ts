import _ from 'lodash';

export const getZcoins = (value: number) => {
  //TODO : HardCoded right now, might need to be considered from config
  return _.ceil((value / 100) * 10);
};
