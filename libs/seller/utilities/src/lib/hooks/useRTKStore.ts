import { ToolkitStore } from '@reduxjs/toolkit/dist/configureStore';
import {
  dispatch,
  FilterInputs,
  store,
  updateSearchKey,
  updateSelectedFilters,
  updateCreateProduct,
  openCartModal,
  closeCartModal,
  RootState,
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

  const dispatchOpenCartModal = () => {
    dispatch(openCartModal());
  };

  const dispatchCloseCartModal = () => {
    dispatch(closeCartModal());
  };

  function observeStore(onChange: (currentStore: RootState) => void) {
    let currentState: any;

    function handleChange() {
      const nextState = store.getState();
      if (nextState !== currentState) {
        currentState = nextState;
        onChange(currentState);
      }
    }

    const unsubscribe = store.subscribe(handleChange);
    handleChange();
    return unsubscribe;
  }

  return {
    dispatchAppliedFilters,
    dispatchSearchKey,
    dispatchOpenCartModal,
    dispatchCloseCartModal,
    selectCommerceRoute,
    createProduct,
    observeStore,
    closeCartModal,
  };
};
