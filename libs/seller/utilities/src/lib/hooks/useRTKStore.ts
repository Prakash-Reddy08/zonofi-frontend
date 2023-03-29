import {
  dispatch,
  FilterInputs,
  store,
  updateSearchKey,
  updateSelectedFilters,
  updateCreateProduct,
  RootState,
  toggleCartModal,
  logOut,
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
    return store.getState().miscellaneous.appParams;
  };

  const dispatchToggleCartModal = () => {
    dispatch(toggleCartModal());
  };

  const dispatchClearStore = () => {
    dispatch(logOut());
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
    dispatchToggleCartModal,
    selectCommerceRoute,
    createProduct,
    observeStore,
    dispatchClearStore,
  };
};
