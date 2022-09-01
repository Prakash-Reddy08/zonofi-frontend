import moment from 'moment';

import {hierarchyAdapter} from './HierarchySlice';
import {store} from '../../../App';

export const hierarchySelectors = hierarchyAdapter.getSelectors(
  (state) => state.hierarchy,
);

export const eventsNativeSelectors = hierarchyAdapter.getSelectors();

const getHierarchyStore = () => store.getState().hierarchyData.hierarchy;

export const getHierarchyItems = (hierarchy = getHierarchyStore()) =>
  eventsNativeSelectors.selectAll(hierarchy);

export const getHierarchyItemIds = (hierarchy = getHierarchyStore()) =>
  eventsNativeSelectors.selectIds(hierarchy);

export const getHierarchyItemById = (id, hierarchy = getHierarchyStore()) =>
  eventsNativeSelectors.selectById(hierarchy, id);

export const getHierarchyItemsCount = (hierarchy = getHierarchyStore()) =>
  eventsNativeSelectors.selectTotal(hierarchy);
