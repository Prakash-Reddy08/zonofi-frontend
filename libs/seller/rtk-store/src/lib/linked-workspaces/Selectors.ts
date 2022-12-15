import { linkedWorkspacesAdapter } from './LinkedWorkspacesSlice';
import { store } from '../../lib';


export const linkedWorkspacesSelectors = linkedWorkspacesAdapter.getSelectors(
  //TO-DO
         //@ts-ignore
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

export const getLinkedWorkspacesById = (ids) => {
  const linkedWorkspaces =
    store.getState().linkedWorkspacesData.linkedWorkspaces;

  const idLinkedWorkspaces = ids.map((id) => {
    return linkedWorkspacesNativeSelectors.selectById(linkedWorkspaces, id);
  });
  return idLinkedWorkspaces;
};

export const getLinkedWorkspaceByPrincipalId = (id) => {
  const linkedWorkspaces =
    store.getState().linkedWorkspacesData.linkedWorkspaces;

  let val;
  const objValues = Object.values(linkedWorkspaces?.entities);
  objValues.map((el) => {
    //TO-DO
         //@ts-ignore
    if (el?.principalWorkspaceId === id || el?.clientWorkspaceId === id) {
      val = el;
    }
  });
  return val;
};
