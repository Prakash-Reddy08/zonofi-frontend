import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { FirebaseTourProgress } from './model';

export const TOUR_FEATURE_KEY = 'tour';

interface initialTourState {
  isTourActive: boolean;
  activeChecklistItemIndexDB: number;
  activeChecklistItemIndex: number;
  activeTourModuleIndex: number;
  activeTourTooltipIndex: number;
  tourDataFromFirebase: FirebaseTourProgress[];
  activeChecklistTaskItem: string;

  checklistSidebarCompletionStatus: any;
  showChecklistCompletionModal: {
    completedChecklist:
      | 'Build Customer List'
      | 'Create Your Digital Catalog'
      | 'Set Up WABA'
      | 'Launch Your Campaign'
      | null;
  };
}

export const initialTourState: initialTourState = {
  isTourActive: false,
  activeChecklistItemIndexDB: 0,
  activeChecklistItemIndex: 0,
  activeTourModuleIndex: 0,
  activeTourTooltipIndex: 0,
  tourDataFromFirebase: [],
  activeChecklistTaskItem: '',

  checklistSidebarCompletionStatus: {},
  showChecklistCompletionModal: { completedChecklist: null },
};

export const tourChecklistToModuleMap = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8],
  [9, 10, 11],
];

export const tourSlice = createSlice({
  name: TOUR_FEATURE_KEY,
  initialState: initialTourState,
  reducers: {
    updateIsTourActive(state, action: PayloadAction<boolean>) {
      state.isTourActive = action.payload;
    },
    updateActiveChecklistItemIndexDB(state, action: PayloadAction<number>) {
      state.activeChecklistItemIndexDB = action.payload;
    },
    updateActiveChecklistItemIndex(state, action: PayloadAction<number>) {
      state.activeChecklistItemIndex = action.payload;
    },
    updateTourDataFromFirebase(
      state,
      action: PayloadAction<FirebaseTourProgress[]>
    ) {
      state.tourDataFromFirebase = action.payload;
    },

    updateChecklistSidebarCompletionStatus(state, action: PayloadAction<any>) {
      state.checklistSidebarCompletionStatus = action.payload;
    },
    updateActiveChecklistTaskItem(state, action: PayloadAction<string>) {
      state.activeChecklistTaskItem = action.payload;
    },
    updateActiveTourTooltipIndex(state, action: PayloadAction<number>) {
      state.activeTourTooltipIndex = action.payload;
    },
    updateShowChecklistCompletionModal(state, action: PayloadAction<any>) {
      state.showChecklistCompletionModal = action.payload;
    },
    updateActiveTourModuleIndex(state, action: PayloadAction<number>) {
      state.activeTourModuleIndex = action.payload;
    },
  },
});

export const {
  updateIsTourActive,
  updateChecklistSidebarCompletionStatus,
  updateActiveChecklistTaskItem,
  updateActiveTourTooltipIndex,
  updateShowChecklistCompletionModal,
  updateActiveChecklistItemIndexDB,
  updateActiveChecklistItemIndex,
  updateTourDataFromFirebase,
  updateActiveTourModuleIndex,
} = tourSlice.actions;

export const getTourSliceState = (rootState: RootState): initialTourState =>
  rootState[TOUR_FEATURE_KEY];

export const getIsTourActive = createSelector(
  getTourSliceState,
  (state) => state.isTourActive
);
export const getTourDataFromFirbase = createSelector(
  getTourSliceState,
  (state) => state.tourDataFromFirebase
);
export const getActiveChecklistItemIndexDB = createSelector(
  getTourSliceState,
  (state) => state.activeChecklistItemIndexDB
);

export const getActiveChecklistItemIndex = createSelector(
  getTourSliceState,
  (state) => state.activeChecklistItemIndex
);

export const getShowChecklistSidebar = createSelector(
  getTourSliceState,
  (state) => false
);
export const getChecklistSidebarCompletionStatus = createSelector(
  getTourSliceState,
  (state) => state.checklistSidebarCompletionStatus
);
export const getActiveChecklistTaskItem = createSelector(
  getTourSliceState,
  (state) => state.activeChecklistTaskItem
);
export const getActiveTourTooltipIndex = createSelector(
  getTourSliceState,
  (state) => state.activeTourTooltipIndex
);
export const getActiveTourModuleIndex = createSelector(
  getTourSliceState,
  (state) => state.activeTourModuleIndex
);
export const getShowChecklistCompletionModal = createSelector(
  getTourSliceState,
  (state) => state.showChecklistCompletionModal
);
