import {
  dispatch,
  FilterInputs,
  updateSelectedFilters,
} from '@zonofi/seller-rtk-store';

export const useRTKStore = () => {
  const dispatchAppliedFilters = async (filterInputs: FilterInputs) => {
    dispatch(updateSelectedFilters(filterInputs));
  };

  return {
    dispatchAppliedFilters,
  };
};
