import { store } from '../../root/ReduxStore';

// export const ekycSelectors = ekycAdapter.getSelectors(
//     (state) => state.ekyc
// );

export const getEkycData = (ekyc = store.getState().ekycData.ekyc) => {
  return ekyc;
};
