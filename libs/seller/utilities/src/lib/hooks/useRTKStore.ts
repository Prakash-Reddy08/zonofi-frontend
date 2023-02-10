import {
  dispatch,
  FilterInputs,
  store,
  updateSearchKey,
  updateSelectedFilters,
  updateCreateProduct,
} from '@zonofi/seller-rtk-store';

export const useRTKStore = () => {
  const dispatchAppliedFilters = async (filterInputs: FilterInputs) => {
    dispatch(updateSelectedFilters(filterInputs));
  };

  const dispatchSearchKey = async (searchKey: string) => {
    dispatch(updateSearchKey(searchKey));
  };

  const createProduct = (status: boolean) => {
    dispatch(updateCreateProduct(status));
  };

  const selectCommerceRoute = () => {
    console.log(
      store.getState().miscellaneous.appParams,
      'rtk store hook selectCommerceRoute'
    );

    return store.getState().miscellaneous.appParams;
  };

  return {
    dispatchAppliedFilters,
    dispatchSearchKey,
    selectCommerceRoute,
    createProduct,
  };
};
