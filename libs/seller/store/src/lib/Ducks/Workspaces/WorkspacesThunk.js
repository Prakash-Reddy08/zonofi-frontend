import { Api } from '../../Middlewares';
import {
  getWorkspacesSuccess,
  getWorkspacesFailed,
  addWorkspace,
  updateWorkspace,
} from './WorkspacesSlice';
import { channelsOperations } from '../ChannelsNew';
import { linkedWorkspacesOperations } from '../LinkedWorkspaces';
import { userOperations } from '../User';
import { sessionOperations } from '../Session';
import { createUUID, bugsnagService } from '@zonofi/seller-utilities';
import { initializeChannel } from '../ChannelsNew/Utils';
import { AlertMessage } from '@zonofi/shared';
import { paymentInvoiceOperations } from '../Invoices';
import moment from 'moment-timezone';
import _pickBy from 'lodash/pickBy';
import _identity from 'lodash/identity';
import { authenticationTokenOperations } from '../AuthenticationToken';

export const getWorkspacesFromServer = (payload) => async (dispatch) => {
  const callback = payload?.successCallBack;
  const isWorkspaceCreationFlowInApp = payload?.isWorkspaceCreationFlowInApp;
  try {
    dispatch(
      sessionOperations.writeSessionData({
        param: 'isWorkspaceFetching',
        value: true,
      })
    );
    const response = await Api.get('workspaces', {
      //@ts-ignore
      token: payload?.token ?? '',
      userId: payload?.userId ?? '',
    });

    if (response) {
      let workspaces = response.data;
      // dispatch(getWorkspacesSuccess({ workspaces: workspaces }));
      let i = 0;
      for (i = 0; i < workspaces?.length; i++) {
        workspaces[i].isInZonoMoney = true;
        workspaces[i].isPaymentInvoicesAvailable = true;
        // const response1 = await Api.get(
        //   `invoiceservice/kyc?workspaceId=${workspaces[i].id}`
        // );
        // if (response1 && response1.status === 200) {
        //   workspaces[i].isInZonoMoney =
        //     response1.data?.kycStatus === 'APPROVED';
        //   if (workspaces[i].isInZonoMoney) {
        //     const payloadInvoice = {
        //       endDate: `${moment()
        //         .endOf('year')
        //         .format('YYYY-MM-DD')} 23:59:59`,
        //       startDate: `${moment()
        //         .startOf('year')
        //         .format('YYYY-MM-DD')} 00:00:00`,
        //       isNoNeedToDispatch: true,
        //       pageNo: 1,
        //       pageSize: 1,
        //       workspaceId: workspaces[i].id,
        //     };
        //     const params = _pickBy({ pageNo: 1, pageSize: 1 }, _identity);
        //     const queryParams = Object.keys(params)
        //       .map((key) => {
        //         const qString = [];
        //         if (Array.isArray(params[key])) {
        //           //@ts-ignore
        //           for (let index = 0; index < params[key].length; index++) {
        //             const value = params[key][index];
        //             qString.push(
        //               `${encodeURIComponent(key)}=${encodeURIComponent(value)}`
        //             );
        //           }
        //           return qString.join('&');
        //         }
        //         return `${encodeURIComponent(key)}=${encodeURIComponent(
        //           params[key]
        //         )}`;
        //       })
        //       .join('&');
        //     const responseInvoice = await Api.get(
        //       `invoiceservice/invoices/${workspaces[i].id}?${queryParams}`
        //     );
        //     if (responseInvoice && responseInvoice.status === 200) {
        //       //@ts-ignore
        //       paymentInvoiceOperations.getPaymentInvoiceRecords(payloadInvoice);
        //       workspaces[i].isPaymentInvoicesAvailable =
        //         responseInvoice.data.totalInvoices > 0;
        //     }
        //   }
        // }
      }

      const channels = [];
      const linkedWorkspaces = [];
      // default channels
      workspaces = workspaces.map((workspace) => {
        // console.log('resoonsee1', workspace);
        if (workspace.channels && workspace.channels.length) {
          let defaultChannelId = '';
          const channelIds = workspace.channels.map((channel) => {
            let mediaObj = {};
            if (channel.isDefault) {
              defaultChannelId = channel.id;
            }
            if (channel?.contentType) {
              mediaObj = {
                channelID: channel.id,
                mediaID: createUUID(),
                mimeType: channel?.contentType ?? '',
                contentUrl: `${channel.id}.${
                  channel?.contentType.split('/')[1]
                }`,
                contentType: 'image',
                isLoading: false,
                localPath: '',
                storageStatus: 'P',
                messageID: '',
              };
            }
            const channelObj = initializeChannel(channel);
            const modifiedChannel = {
              ...channelObj,
              avatar: mediaObj,
            };
            channels.push({ ...modifiedChannel, id: channel.id });
            return channel.id;
          });
          workspace.channels = channelIds;
          workspace.defaultChannelId = defaultChannelId;
        } else {
          workspace.channels = [];
        }

        // principals

        if (workspace.principal && workspace.principal.length) {
          const principalIds = workspace.principal.map((principal) => {
            if (principal.channels && principal.channels.length) {
              const channelIds = principal.channels.map((channel) => {
                let mediaObj = {};
                if (channel?.contentType) {
                  mediaObj = {
                    channelID: channel.id,
                    mediaID: createUUID(),
                    mimeType: channel?.contentType ?? '',
                    contentUrl: `${channel.id}.${
                      channel?.contentType.split('/')[1]
                    }`,
                    contentType: 'image',
                    isLoading: false,
                    localPath: '',
                    storageStatus: 'P',
                    messageID: '',
                  };
                }
                const channelObj = initializeChannel(channel);
                const modifiedChannel = {
                  ...channelObj,
                  avatar: mediaObj,
                  workspaceId: workspace.id,
                };
                channels.push({ ...modifiedChannel, id: channel.id });
                return channel.id;
              });
              principal.channels = channelIds;
            } else {
              principal.channels = [];
            }
            linkedWorkspaces.push({ ...principal, id: principal.id });
            return principal.id;
          });
          workspace.principals = principalIds;
        } else {
          workspace.principals = [];
        }

        // clients

        if (workspace.client && workspace.client.length) {
          const clientIds = workspace.client.map((client) => {
            if (client.channels && client.channels.length) {
              const channelIds = client.channels.map((channel) => {
                let mediaObj = {};
                if (channel?.contentType) {
                  mediaObj = {
                    channelID: channel.id,
                    mediaID: createUUID(),
                    mimeType: channel?.contentType ?? '',
                    contentUrl: `${channel.id}.${
                      channel?.contentType.split('/')[1]
                    }`,
                    contentType: 'image',
                    isLoading: false,
                    localPath: '',
                    storageStatus: 'P',
                    messageID: '',
                  };
                }
                const channelObj = initializeChannel(channel);
                const modifiedChannel = {
                  ...channelObj,
                  avatar: mediaObj,
                  workspaceId: workspace.id,
                };

                channels.push({ ...modifiedChannel, id: channel.id });
                return channel.id;
              });
              client.channels = channelIds;
            } else {
              client.channels = [];
            }
            linkedWorkspaces.push({ ...client, id: client.id });
            return client.id;
          });
          console.log('clientIds', clientIds);
          workspace.clients = clientIds;
        } else {
          workspace.clients = [];
        }

        if (workspace.spaceName) {
          workspace.spaceName = workspace.spaceName;
        }
        workspace.isAutoInvoiceComm =
          workspace.businessDetails.isAutoInvoiceComm ?? true;

        return workspace;
      });

      console.log('channels in thunk', channels, workspaces, linkedWorkspaces);
      /**
       * callback exists in the workspace creation flow
       * isWorkspaceCreationFlowInApp is true for workspace creation inside App
       */
      // if (callback && !isWorkspaceCreationFlowInApp) {
      //   dispatch(
      //     sessionOperations.writeSessionData({
      //       param: 'isSuccess',
      //       value: true,
      //     }),
      //   );
      // }

      const channelsExcludingThreads = channels.filter(
        (c) => c.channelType !== 'TH'
      );

      dispatch(channelsOperations.updateChannels(channelsExcludingThreads));

      dispatch(
        linkedWorkspacesOperations.updateLinkedWorkspaces(linkedWorkspaces)
      );
      dispatch(getWorkspacesSuccess({ workspaces: workspaces }));

      dispatch(
        sessionOperations.writeSessionData({
          param: 'isWorkspaceFetching',
          value: false,
        })
      );
      const user = userOperations.getUser();
      if (user.id && !user.workspaceId) {
        dispatch(
          userOperations.updateUser({ ...user, workspaceId: workspaces[0].id })
        );
      }

      if (callback) callback();
      // Analytics.track('otp_verified', {mobile: payload.mobile});
    }
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting workspaces',
      });
      dispatch(getWorkspacesFailed(err.toString()));
      console.log(err);
      // ToastAndroid.showWithGravityAndOffset(
      //   'Error getting workspaces.',
      //   ToastAndroid.LONG,
      //   ToastAndroid.BOTTOM,
      //   0,
      //   150,
      // );
    }
  }
};

export const createWorkspace = (payload) => async (dispatch) => {
  const { workspaceObj, isWorkspaceCreationFlowInApp } = payload;
  try {
    const response = await Api.post('workspaces', workspaceObj);
    const workspace = response.data;
    if (response?.status === 200) {
      const tokens = authenticationTokenOperations.getAllTokens();
      Api.post('regenerate/token', {
        ...tokens,
        workspaceId: workspace.id,
      }).then((res) => {
        if (res.status === 200) {
          dispatch(
            authenticationTokenOperations.writeAuthenticationTokenData({
              param: 'token',
              value: res.data.token,
            })
          );
          dispatch(
            authenticationTokenOperations.writeAuthenticationTokenData({
              param: 'refreshToken',
              value: res.data.refreshToken,
            })
          );
        } else if (res?.status === 401) {
          dispatch(userOperations.logout());
        } else if (res.status === 422 || !tokens.refreshToken) {
          dispatch(userOperations.logout());
        }
      });
      dispatch(addWorkspace(workspace));
    }
    // }

    payload.successCallBack(workspace);
    // Analytics.track('otp_verified', {mobile: payload.mobile});
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in creating workspaces',
      });
      dispatch(getWorkspacesFailed(err.toString()));
      console.log(err);
      // ToastAndroid.showWithGravityAndOffset(
      //   'Error getting workspaces.',
      //   ToastAndroid.LONG,
      //   ToastAndroid.BOTTOM,
      //   0,
      //   150,
      // );
    }
  }
};

export const updateWorkspaceDetails = (payload) => async (dispatch) => {
  try {
    const response = await Api.put('workspace/details', payload);

    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in updating workspace details',
      });
      console.log(err);
    }
  }
  return '';
};

export const updateWorkspaceCredentials = (payload) => async (dispatch) => {
  try {
    const response = await Api.post('workspace-details/credentials', payload);
    return response;
  } catch (err) {
    bugsnagService.notify({
      error: 'Error in updating workspace credentials',
    });
    return err;
  }
};

export const switchWorkspace = (payload) => async (dispatch) => {
  const id = payload;
  const user = userOperations.getUser();
  try {
    const tokens = authenticationTokenOperations.getAllTokens();
    Api.post('regenerate/token', {
      ...tokens,
      workspaceId: id,
    }).then((res) => {
      if (res.status === 200) {
        dispatch(
          authenticationTokenOperations.writeAuthenticationTokenData({
            param: 'token',
            value: res.data.token,
          })
        );
        dispatch(
          authenticationTokenOperations.writeAuthenticationTokenData({
            param: 'refreshToken',
            value: res.data.refreshToken,
          })
        );
      } else if (res?.status === 401) {
        dispatch(userOperations.logout());
      } else if (res.status === 422 || !tokens.refreshToken) {
        dispatch(userOperations.logout());
      }
    });
    dispatch(userOperations.updateUser({ ...user, workspaceId: id }));
  } catch (err) {
    console.log('error in workspace change', 1);
  }
};

export const updateRecentlyViewedChannelInWorkspace =
  (payload) => async (dispatch) => {
    const workspace = payload;
    try {
      dispatch(updateWorkspace(workspace));
    } catch (err) {
      bugsnagService.notify({
        error: 'Error in update recently viewed channel in workspace',
      });
      console.log('error in updateRecentlyViewedChannelInWorkspace ', err);
    }
  };

export const getWorkspaceFY = () => async (dispatch) => {
  try {
    const response = await Api.get('workspaces/fy');
    return response;
  } catch (err) {
    if (err && err.response && err.response.status !== 401) {
      AlertMessage(
        'ERROR',
        'Something went wrong, Please try after some time.'
      );
      bugsnagService.notify({
        error: 'Error in getting financial year details',
      });
      console.log(err);
    }
  }
  return '';
};
