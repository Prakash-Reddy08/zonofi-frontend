import { default as linkedWorkspacesData } from './LinkedWorkspacesSlice';
import { combineReducers } from '@reduxjs/toolkit';
export {
  addLinkedWorkspace,
  addLinkedWorkspaces,
  updateLinkedWorkspace,
  updateLinkedWorkspaces,
} from './LinkedWorkspacesSlice';
export {
  getAllLinkedWorkspaces,
  getAllLinkedWorkspaceIds,
  getLinkedWorkspaceById,
  getLinkedWorkspacesCount,
  getLinkedWorkspacesById,
  getLinkedWorkspaceByPrincipalId,
} from './Selectors';

export * from './model';
export const linkedWorkspacesReducer = combineReducers({
  linkedWorkspaces: linkedWorkspacesData,
});
