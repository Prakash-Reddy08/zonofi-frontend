import { SiftScreenEnum } from '../model';

export const siftUrlWriter = (state: any, siftScreen: SiftScreenEnum) => {
  const filterToWriteToUrl = state?.sift?.[siftScreen];
  console.log('filterToWriteToUrl: ', filterToWriteToUrl);
  // console.log('state siftScreen: ', state, siftScreen);
};
