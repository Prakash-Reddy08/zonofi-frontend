import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { store } from '../root/ReduxStore.store';

export const COMMON_FEATURE_KEY = 'commonData';

export interface CommonDataState {
  searchKey: string;
  selectedItemIds: string[];
  selectedItemsMap: Record<any, any>;
  isSimulation: boolean;
}

export const initialCommonDataState: CommonDataState = {
  searchKey: '',
  selectedItemIds: [],
  selectedItemsMap: {},
  isSimulation: false,
};

export const commonDataSlice = createSlice({
  name: COMMON_FEATURE_KEY,
  initialState: initialCommonDataState,
  reducers: {
    updateSearchKey: (state, action: PayloadAction<string>) => {
      state.searchKey = action.payload;
    },
    removeSearchKey: (state) => {
      state.searchKey = '';
    },
    updateSelectedItemIds: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      const index = state.selectedItemIds.indexOf(id);

      if (index > -1) {
        state.selectedItemIds.splice(index, 1);
      } else {
        state.selectedItemIds.push(id);
      }
    },
    updateSelectedItemsMap: (state, action: PayloadAction<any>) => {
      if (Array.isArray(action.payload)) {
        state.selectedItemIds = action.payload.map((item: any) => item.id);
        state.selectedItemsMap = action.payload.reduce(
          (acc: any, item: any) => {
            acc[item.id] = item;
            return acc;
          },
          {}
        );
        return;
      }

      const item = action.payload;
      const itemId = item.id;

      const alreadySelected = state.selectedItemIds.includes(itemId);

      if (alreadySelected) {
        state.selectedItemIds = state.selectedItemIds.filter(
          (id) => id !== itemId
        );
        delete state.selectedItemsMap[itemId];
      } else {
        state.selectedItemIds.push(itemId);
        state.selectedItemsMap[itemId] = item;
      }
    },
    clearSelectedItemIds: (state) => {
      state.selectedItemIds = [];
    },
    clearSelectedItemsMap: (state) => {
      state.selectedItemsMap = {};
    },
    updateisSimulation: (state, action: PayloadAction<boolean>) => {
      state.isSimulation = action.payload;
    },
  },
});

export const commonDataReducer = commonDataSlice.reducer;

export const {
  updateSearchKey,
  removeSearchKey,
  updateSelectedItemIds,
  updateSelectedItemsMap,
  clearSelectedItemIds,
  clearSelectedItemsMap,
  updateisSimulation,
} = commonDataSlice.actions;

export const getCommonDataSliceState = (
  rootState: ReturnType<typeof store.getState>
): CommonDataState => rootState[COMMON_FEATURE_KEY];

export const getSearchKey = createSelector(
  getCommonDataSliceState,
  (state) => state.searchKey
);

export const getSelectedItemIds = createSelector(
  getCommonDataSliceState,
  (state) => state.selectedItemIds
);

export const getSelectedItems = createSelector(
  getCommonDataSliceState,
  (state) => Object.values(state.selectedItemsMap)
);

export const getIsSimulation = createSelector(
  getCommonDataSliceState,
  (state) => state.isSimulation
);
