import { hierarchyAdapter } from './HierarchySlice';
import { store } from '../../root/ReduxStore';

export const hierarchySelectors = hierarchyAdapter.getSelectors(
  //@ts-ignore
  (state) => state.hierarchy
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
