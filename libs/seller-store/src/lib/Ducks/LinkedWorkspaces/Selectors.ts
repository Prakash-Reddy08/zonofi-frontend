//@ts-nocheck
import { linkedWorkspacesAdapter } from './LinkedWorkspacesSlice';
import { store } from '../../root/ReduxStore';

export const linkedWorkspacesSelectors = linkedWorkspacesAdapter.getSelectors(
  (state) => state.linkedWorkspaces
);

export const linkedWorkspacesNativeSelectors =
  linkedWorkspacesAdapter.getSelectors();

export const getAllLinkedWorkspaces = (linkedWorkspaces) => {
  if (!linkedWorkspaces) {
    linkedWorkspaces = store.getState().linkedWorkspacesData.linkedWorkspaces;
  }
  return linkedWorkspacesNativeSelectors.selectAll(linkedWorkspaces);
};
export const getAllLinkedWorkspaceIds = (linkedWorkspaces) => {
  return linkedWorkspacesNativeSelectors.selectIds(linkedWorkspaces);
};
export const getLinkedWorkspaceById = (id, linkedWorkspaces) => {
  if (!linkedWorkspaces) {
    linkedWorkspaces = store.getState().linkedWorkspacesData.linkedWorkspaces;
  }
  return linkedWorkspacesNativeSelectors.selectById(linkedWorkspaces, id);
};
export const getLinkedWorkspacesCount = (linkedWorkspaces) => {
  if (!linkedWorkspaces) {
    linkedWorkspaces = store.getState().linkedWorkspacesData.linkedWorkspaces;
  }
  return linkedWorkspacesNativeSelectors.selectTotal(linkedWorkspaces);
};

export const getLinkedWorkspacesById = (ids, linkedWorkspaces) => {
  if (!linkedWorkspaces) {
    linkedWorkspaces = store.getState().linkedWorkspacesData.linkedWorkspaces;
  }

  const idLinkedWorkspaces = ids.map((id) => {
    return linkedWorkspacesNativeSelectors.selectById(linkedWorkspaces, id);
  });
  return idLinkedWorkspaces;
};

export const getLinkedWorkspaceByPrincipalId = (id, linkedWorkspaces) => {
  if (!linkedWorkspaces) {
    linkedWorkspaces = store.getState().linkedWorkspacesData.linkedWorkspaces;
  }
  let val;
  const objValues = Object.values(linkedWorkspaces?.entities);
  objValues.map((el) => {
    if (el?.principalWorkspaceId === id || el?.clientWorkspaceId === id) {
      val = el;
    }
  });
  return val;
};
