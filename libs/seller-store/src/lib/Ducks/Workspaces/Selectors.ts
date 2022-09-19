import { workspacesAdapter } from './WorkspacesSlice';
import { store } from '../../root/ReduxStore';

export const workspacesSelectors = workspacesAdapter.getSelectors(
  //@ts-ignore
  (state) => state.workspaces
);

export const workspacesNativeSelectors = workspacesAdapter.getSelectors();

export const getAllWorkspaces = (workspaces) => {
  if (!workspaces) {
    workspaces = store.getState().workspacesData.workspaces;
  }
  return workspacesNativeSelectors.selectAll(workspaces);
};
export const getAllWorkspaceIds = (workspaces) => {
  if (!workspaces) {
    workspaces = store.getState().workspacesData.workspaces;
  }
  return workspacesNativeSelectors.selectIds(workspaces);
};
export const getWorkspaceById = (id, workspaces) => {
  if (!workspaces) {
    workspaces = store.getState().workspacesData.workspaces;
  }
  return workspacesNativeSelectors.selectById(workspaces, id);
};
export const getWorkspacesCount = (workspaces) => {
  if (!workspaces) {
    workspaces = store.getState().workspacesData.workspaces;
  }
  return workspacesNativeSelectors.selectTotal(workspaces);
};
