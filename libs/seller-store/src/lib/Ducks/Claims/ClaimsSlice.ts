import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from 'State/ReduxStore';
import { Claim } from './ClaimsModel';
import { getClaims } from './ClaimsThunk';

const CLAIMS_STATE_KEY = 'Claims';

export interface claimsState {
  claim: Claim;
  isLoading: boolean;
  error: string;
}

const initialState: claimsState = {
  claim: null,
  isLoading: true,
  error: '',
};

const claimsSlice = createSlice({
  name: CLAIMS_STATE_KEY,
  initialState,
  reducers: {
    addClaimsSegments(state, action: PayloadAction<Claim[]>) {
      state.claim = action.payload[0];
      state.isLoading = false;
    },
  },
  extraReducers: {
    [(getClaims.pending as unknown) as string]: (state) => {
      state.isLoading = true;
    },
    [(getClaims.fulfilled as unknown) as string]: (state, action) => {
      claimsSlice.caseReducers.addClaimsSegments(state, action);
      state.isLoading = false;
    },
    [(getClaims.rejected as unknown) as string]: (state, { payload }) => {
      if (payload) {
        //@ts-ignore
        state.error = payload.message;
      }
      state.isLoading = false;
    },
  },
});

export const { addClaimsSegments } = claimsSlice.actions;

export const getClaimsState = createSelector(
  (state: RootState) => state.claimsData.claims,
  (claimsState: claimsState) => {
    return claimsState;
  },
);

export default claimsSlice.reducer;
