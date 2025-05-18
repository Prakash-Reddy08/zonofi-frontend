import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../root';
import { FirebaseTourProgress } from './model';

export const TOUR_FEATURE_KEY = 'tour';

export type Expanded = 'panel1' | 'panel2' | 'panel3' | 'panel4' | null;

interface initialTourState {
  isTourActive: boolean;
  activeChecklistItemIndex: number;
  tourDataFromFirebase: FirebaseTourProgress[];

  isSidebarStateChanged: boolean;
  checklistItemCompleted: any;
  checklistSidebarCompletionStatus: any;
  checklistTemplateSidebar: any;
  activeChecklistTaskItem: string;
  expandPanelFromHomeScreen: Expanded;
  pauseTourRun: boolean;
  currentTourStepIndex: number;
  closeDrawer: 'add' | 'details' | 'edit' | null;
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

  isSidebarStateChanged: false,
  checklistItemCompleted: {},
  checklistSidebarCompletionStatus: {},
  checklistTemplateSidebar: [],
  activeChecklistTaskItem: '',
  expandPanelFromHomeScreen: null,
  pauseTourRun: false,
  currentTourStepIndex: 0,
  closeDrawer: null,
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

    updateIsSidebarStateChanged(state, action: PayloadAction<boolean>) {
      state.isSidebarStateChanged = action.payload;
    },
    updateChecklistItemCompleted(state, action: PayloadAction<any>) {
      state.checklistItemCompleted = action.payload;
    },
    updateChecklistSidebarCompletionStatus(state, action: PayloadAction<any>) {
      state.checklistSidebarCompletionStatus = action.payload;
    },
    updateChecklistTemplateSidebar(state, action: PayloadAction<any>) {
      state.checklistTemplateSidebar = action.payload;
    },
    updateActiveChecklistTaskItem(state, action: PayloadAction<string>) {
      state.activeChecklistTaskItem = action.payload;
    },
    updateExpandPanelFromHomeScreen(state, action: PayloadAction<Expanded>) {
      state.expandPanelFromHomeScreen = action.payload;
    },
    updatePauseTourRun(state, action: PayloadAction<boolean>) {
      state.pauseTourRun = action.payload;
    },
    updateCurrentTourStepIndex(state, action: PayloadAction<number>) {
      state.currentTourStepIndex = action.payload;
    },
    updateCloseDrawer(
      state,
      action: PayloadAction<'add' | 'details' | 'edit' | null>
    ) {
      state.closeDrawer = action.payload;
    },
    updateShowChecklistCompletionModal(state, action: PayloadAction<any>) {
      state.showChecklistCompletionModal = action.payload;
    },
  },
});

export const {
  updateIsTourActive,
  updateIsSidebarStateChanged,
  updateChecklistItemCompleted,
  updateChecklistSidebarCompletionStatus,
  updateChecklistTemplateSidebar,
  updateActiveChecklistTaskItem,
  updateExpandPanelFromHomeScreen,
  updatePauseTourRun,
  updateCurrentTourStepIndex,
  updateCloseDrawer,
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
export const isSidebarStateChanged = createSelector(
  getTourSliceState,
  (state) => state.isSidebarStateChanged
);
export const getChecklistItemCompleted = createSelector(
  getTourSliceState,
  (state) => state.checklistItemCompleted
);
export const getChecklistSidebarCompletionStatus = createSelector(
  getTourSliceState,
  (state) => state.checklistSidebarCompletionStatus
);
export const getChecklistTemplateSideabar = createSelector(
  getTourSliceState,
  (state) => state.checklistTemplateSidebar
);
export const getActiveChecklistTaskItem = createSelector(
  getTourSliceState,
  (state) => state.activeChecklistTaskItem
);
export const getExpandPanelFromHomeScreen = createSelector(
  getTourSliceState,
  (state) => state.expandPanelFromHomeScreen
);
export const getPauseTourRun = createSelector(
  getTourSliceState,
  (state) => state.pauseTourRun
);
export const getCurrentTourStepIndex = createSelector(
  getTourSliceState,
  (state) => state.currentTourStepIndex
);
export const getCloseDrawer = createSelector(
  getTourSliceState,
  (state) => state.closeDrawer
);
export const getShowChecklistCompletionModal = createSelector(
  getTourSliceState,
  (state) => state.showChecklistCompletionModal
);
