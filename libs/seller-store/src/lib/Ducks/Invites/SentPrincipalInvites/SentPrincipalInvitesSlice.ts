import {
  createSlice,
  createEntityAdapter,
  PayloadAction,
} from '@reduxjs/toolkit';
import { isWeb } from '../../../../Common/Utils/config';
import {
  sendPrincipalInvite,
  reInviteCustomer,
  inviteUploadedCustomer,
} from './SentPrincipalInvitesThunk';

interface State {
  isLoading: boolean;
}

const initialState: State = {
  isLoading: false,
};

export const adapter = createEntityAdapter();

const slice = createSlice({
  name: 'sentPrincipalInvites',
  initialState: adapter.getInitialState(initialState),
  reducers: {
    updateCustomer: adapter.upsertOne,
    getCustomerListSuccess(state, action: PayloadAction<any>) {
      console.log('state in get 21319847983264', action.payload.customerList);
      if (isWeb()) {
        console.log(
          'state in get 21319847983264 web hhh',
          action.payload.customerList,
        );
        adapter.setAll(state, action.payload.customerList);
        console.log(
          'state in get 21319847983264 web hhh2',
          action.payload.customerList,
          state,
        );
      } else {
        if (action.payload.param || action.payload.pageNo === 1) {
          adapter.setAll(state, action.payload.customerList);
        } else {
          adapter.upsertMany(state, action.payload.customerList);
        }
      }

      return state;
    },
  },

  extraReducers: {
    // [(getCustomersList.pending as unknown) as string]: (state, action) => {
    //   state.isLoading = true;
    // },
    // [(getCustomersList.fulfilled as unknown) as string]: (state, action) => {
    //   state.isLoading = false;
    //   if (action?.payload?.data) {
    //     adapter.setAll(state, action.payload.data ?? []);
    //   }
    // },
    // [(getCustomersList.rejected as unknown) as string]: (state, action) => {
    //   state.isLoading = false;
    // },
    [(sendPrincipalInvite.pending as unknown) as string]: (state, action) => {
      state.isLoading = true;
    },
    [(sendPrincipalInvite.fulfilled as unknown) as string]: (state, action) => {
      state.isLoading = false;
      if (action?.payload?.data?.success) {
        adapter.addOne(state, action.payload.data);
      }
    },
    [(sendPrincipalInvite.rejected as unknown) as string]: (state, action) => {
      state.isLoading = false;
    },
    [(inviteUploadedCustomer.pending as unknown) as string]: (
      state,
      action,
    ) => {
      state.isLoading = true;
    },
    [(inviteUploadedCustomer.fulfilled as unknown) as string]: (
      state,
      action,
    ) => {
      state.isLoading = false;
      if (action?.payload?.data) {
        adapter.upsertOne(state, {
          id: action.meta.arg,
          status: 'P',
        } as any);
      }
    },
    [(inviteUploadedCustomer.rejected as unknown) as string]: (
      state,
      action,
    ) => {
      state.isLoading = false;
    },
    [(reInviteCustomer.pending as unknown) as string]: (state, action) => {
      state.isLoading = true;
    },
    [(reInviteCustomer.fulfilled as unknown) as string]: (state, action) => {
      state.isLoading = false;
    },
    [(reInviteCustomer.rejected as unknown) as string]: (state, action) => {
      state.isLoading = false;
    },
  },
});

export const { getCustomerListSuccess, updateCustomer } = slice.actions;
export default slice.reducer;
