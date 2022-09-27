//@ts-nocheck

import { Api } from '@zonofi/seller-helpers';
import { AlertMessage } from '@zonofi/seller-components';
import { bugsnagService } from '@zonofi/seller-helpers';
import { Claim } from './ClaimsModel';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import { createAsyncThunk } from '@reduxjs/toolkit';

interface Payload {
  principalWorkspaceId: string;
  requestedTotalItems: string;
  inviteId: string;
  // claimIds: string[];
}
export const getClaims = createAsyncThunk(
  'customers/search',
  async (payload: Payload) => {
    try {
      const {
        principalWorkspaceId,
        requestedTotalItems,
        inviteId,
        // claimIds,
      } = payload;
      const url = `ledger/claims/view/latest?${getQueryParams(payload)}`;
      const response = await Api.get<Claim[]>(url, {
        headers: {
          principalWorkspaceId: principalWorkspaceId,
          requestedTotalItems: requestedTotalItems,
          inviteId: inviteId,
          // claimIds: claimIds,
        },
      });
      return response.data;
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        console.log(err);
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({
          error: 'Error in displaying TodayByCustomers data',
        });
      }
    }
  }
);

const getQueryParams = (payload: any) => {
  const params = _pickBy(payload, _identity);
  return Object.keys(params)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`
    )
    .join('&');
};
