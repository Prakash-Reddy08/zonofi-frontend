import {
  dispatch,
  FilterInputs,
  store,
  updateSelectedFilters,
} from '@zonofi/seller-rtk-store';

export const useRTKStore = () => {
  const dispatchAppliedFilters = async (filterInputs: FilterInputs) => {
    dispatch(updateSelectedFilters(filterInputs));
  };

  const selectCommerceRoute = () => {
    return store.getState().miscellaneous.appParams;
  };

  return {
    dispatchAppliedFilters,
    selectCommerceRoute,
  };
};
