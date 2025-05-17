import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { FirebaseTourProgress } from './model';

export const TOUR_FEATURE_KEY = 'tour';

interface initialTourState {
  isTourActive: boolean;
  activeChecklistItemIndex: number;
  tourDataFromFirebase: FirebaseTourProgress[];
  currentTourStepIndex: number;
  activeChecklistTaskItem: string;

  checklistSidebarCompletionStatus: any;
  pauseTourRun: boolean;
  // closeDrawer: 'add' | 'details' | 'edit' | null;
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
  activeChecklistItemIndex: 0,
  tourDataFromFirebase: [],
  currentTourStepIndex: 0,
  activeChecklistTaskItem: '',

  checklistSidebarCompletionStatus: {},
  pauseTourRun: false,
  // closeDrawer: null,
  showChecklistCompletionModal: { completedChecklist: null },
};

export const tourSlice = createSlice({
  name: TOUR_FEATURE_KEY,
  initialState: initialTourState,
  reducers: {
    updateIsTourActive(state, action: PayloadAction<boolean>) {
      state.isTourActive = action.payload;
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
    updatePauseTourRun(state, action: PayloadAction<boolean>) {
      state.pauseTourRun = action.payload;
    },
    updateCurrentTourStepIndex(state, action: PayloadAction<number>) {
      state.currentTourStepIndex = action.payload;
    },
    updateShowChecklistCompletionModal(state, action: PayloadAction<any>) {
      state.showChecklistCompletionModal = action.payload;
    },
  },
});

export const {
  updateIsTourActive,
  updateChecklistSidebarCompletionStatus,
  updateActiveChecklistTaskItem,
  updatePauseTourRun,
  updateCurrentTourStepIndex,
  updateShowChecklistCompletionModal,
  updateActiveChecklistItemIndex,
  updateTourDataFromFirebase,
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
export const getPauseTourRun = createSelector(
  getTourSliceState,
  (state) => state.pauseTourRun
);
export const getCurrentTourStepIndex = createSelector(
  getTourSliceState,
  (state) => state.currentTourStepIndex
);
export const getShowChecklistCompletionModal = createSelector(
  getTourSliceState,
  (state) => state.showChecklistCompletionModal
);
