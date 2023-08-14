import { createEntityAdapter } from '@reduxjs/toolkit';
import { RootState, store } from '@zonofi/seller-rtk-store';

export const sessionAdapter = createEntityAdapter<any>({
  selectId: (session) => session.id,
});

export const sessionSelectors = sessionAdapter.getSelectors(
  //@ts-ignore
  (state: RootState) => state.session
);

export const getAllSessionData = () => {
  return store.getState().sessionData;
};
