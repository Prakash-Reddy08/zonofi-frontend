import { createAsyncThunk } from '@reduxjs/toolkit';
import { bugsnagService } from '../../../../Bugsnag/BugsnagService';
import { AlertMessage } from '../../../../Common/Components/AlertMessage';
import { Api } from '../../../Middlewares';

export const getReceivedPrincipalInvite = createAsyncThunk(
  'invites/getReceivedPrincipalInvite',
  async () => {
    try {
      const response = await Api.get(`principalinvite`);
      return response;
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({
          error: 'Error in getting received principal invites'
        });
        console.log('error in principal invites', err);
      }
    }
  }
);

export const onAcceptReceivedPrincipalInvite = createAsyncThunk(
  'invites/onAcceptReceivedPrincipalInvite',
  async ({ workspaceId: invitedWorkspaceId, inviteId }: any) => {
    try {
      const response = await Api.put(`accept/principalinvite/${inviteId}`, {
        invitedWorkspaceId
      });
      return response;
    } catch (err) {
      if (err && err.response && err.response.status !== 401) {
        AlertMessage(
          'ERROR',
          'Something went wrong, Please try after some time.'
        );
        bugsnagService.notify({
          error: 'Error in accepting received principal invite'
        });
        console.log(err);
        // return err; // Todo: Add error handling
      }
    }
  }
);
