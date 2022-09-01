import { ekycAdapter } from './EkycSlice';
import { store } from '../../../App';

// export const ekycSelectors = ekycAdapter.getSelectors(
//     (state) => state.ekyc
// );

export const getEkycData = (
    ekyc = store.getState().ekycData.ekyc
    ) => {
    return ekyc;
};