import { createEntityAdapter } from '@reduxjs/toolkit';
import { Workspace } from './model';
import { RootState, store } from '@zonofi/seller-rtk-store';

export const workspaceAdapter = createEntityAdapter<Workspace>({
  selectId: (workspace) => workspace.id,
});

export const workspaceSelectors = workspaceAdapter.getSelectors(
  //@ts-ignore
  (state: RootState) => state.workspace
);

export const getWorkspaceCount = () => {
  return store.getState().workspace.workspaces.length;
};

export const getIsInZonoMoney = () => {
  return store.getState().workspace.workspace.isInZonoMoney ?? false;
};

export const getAllWorkspaces = () => {
  return store.getState().workspace.workspaces;
};

export const getCurrentWorkspaceId = () => {
  return store.getState().workspace.workspace.id;
};
