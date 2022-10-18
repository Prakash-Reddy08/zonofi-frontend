import { createSelector, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { RootState } from '../../root/ReduxStore';
import { SettlementDetails, SettlementResponse } from './SettlementModel';
import { getSettlementListData } from './SettlementsThunk';

export interface SettlementsState {
  data: SettlementDetails[];
  isloading: boolean;
}

const initialState: SettlementsState = {
  data: [],
  isloading: true,
};

const Settlementslice = createSlice({
  name: 'settlements',
  initialState,
  reducers: {
    addSettlements(state, action: PayloadAction<SettlementResponse>) {
      const resultantData = [];
      if (action?.payload?.statusCode === 200) {
        action?.payload?.settlements?.map((el) => {
          el.payments.map((v) =>
            resultantData.push({
              ...v,
              settlementAmount: el.settlementAmount,
              settlementDate: el.settlementDate,
              settlementStatus: el.settlementStatus,
              settlementUtr: el.settlementUtr,
              transferId: el.transferId,
              transferUtr: el.transferUtr,
            })
          );
        });
        state.data = resultantData;
      }
    },
  },
  extraReducers: {
    [getSettlementListData.pending as unknown as string]: (state) => {
      state.isloading = true;
    },
    [getSettlementListData.fulfilled as unknown as string]: (state, action) => {
      Settlementslice.caseReducers.addSettlements(state, action);
      state.isloading = false;
    },
    [getSettlementListData.rejected as unknown as string]: (
      state,
      { payload }
    ) => {
      if (payload) {
        //@ts-ignore
        state.error = payload.message;
      }
      state.isloading = false;
      state.data = [];
    },
  },
});

export const getSettlementsState = createSelector(
  (state: RootState) => state.settlementsData.settlements,
  (settlementsState: SettlementsState) => {
    return settlementsState;
  }
);
export const { addSettlements } = Settlementslice.actions;

export default Settlementslice.reducer;
