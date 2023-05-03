// @ts-nocheck
import moment from 'moment';
// import {getMergedAttributes} from '../../State/Utils/MergeAttributes';

// removed seller store

// import {
//   dispatch,
//   channelsOperations,
//   workspacesOperations,
//   invitesOperations,
//   invoicesOperations,
//   eventsOperations,
//   importOperations,
//   downloadsOperations,
//   userOperations,
//   threadOperations,
//   Api,
// } from '@zonofi/seller-store';
import { DocumentDownloader } from '@zonofi/seller-utilities';

//TO-DO
// import { AlertMessage } from '@zonofi/seller-components';

export default class SpecialMessageProcessor {
  // constructor(msg, userId) {
  //   this.msg = msg;
  //   this.loggedInUserId = userId;
  // }

  // handleTMLN = () => {
  //   const { data } = this.msg;
  //   const user = userOperations.getUser();
  //   console.log('handleTMLN', data, user);
  //   if (data?.workspaceId === user?.workspaceId) {
  //     // dispatch(eventsOperations.addEvent(data));

  //     // dispatch(eventsOperations.updateEventsSummary(data));
  //     dispatch(
  //       eventsOperations.getEventsFromServer({
  //         workspaceId: user?.workspaceId,
  //         pageNo: 1,
  //         startDate: moment().format('MM-DD-YYYY'),
  //       })
  //     );
  //   }
  // };

  // handleWSMU = () => {
  //   dispatch(workspacesOperations.getWorkspacesFromServer());
  // };

  // handleWSMR = () => {
  //   console.log('handleWSMR', this.msg);
  //   dispatch(workspacesOperations.getWorkspacesFromServer());
  //   if (this.msg?.data?.userId) {
  //     const userData = {
  //       teamInviteId: null,
  //       id: this.msg?.data?.userId,
  //     };
  //     console.log('userData', userData);
  //     dispatch(userOperations.updateUser(userData));
  //   }
  //   dispatch(
  //     invitesOperations.getSentTeamInvitesFromServer({
  //       workspaceId: this.msg.data.workspaceId,
  //     })
  //   );
  //   //TO-DO
  //   // AlertMessage(`${this.msg.text}`);
  // };

  // handleCLMC = () => {
  //   dispatch(workspacesOperations.getWorkspacesFromServer());
  // };

  // handleDWLD = async () => {
  //   const workspaceId = this.msg.data.queryParams.workspaceId;
  //   const { id, downloadContentType } = this.msg.data;
  //   let filename;
  //   const fileId =
  //     this.msg?.data?.taskType === 'order' ? this.msg.data?.fileName : id;
  //   if (this.msg?.data?.taskType === 'order') {
  //     filename = `${this.msg.data?.fileName}.${downloadContentType}`;
  //   } else {
  //     filename = `${id}.${downloadContentType}`;
  //   }
  //   let fileType;
  //   if (downloadContentType === 'csv') {
  //     fileType = 'text/csv';
  //   } else {
  //     fileType = 'application.pdf';
  //   }
  //   if (
  //     //@ts-ignore
  //     this.msg.data.status !== 'F' &&
  //     //@ts-ignore
  //     this.msg.senderID === this.loggedInUserId
  //   ) {
  //     try {
  //       if (workspaceId) {
  //         const getSignedUrlResponse = await Api.post('sign/url', {
  //           destination: 'workspaces',
  //           workspaceId,
  //           fileName: `/${filename}`,
  //           method: 'get',
  //           contentType: fileType,
  //         });
  //         console.log(
  //           'got presigned Url',
  //           getSignedUrlResponse.data.presignedUrl
  //         );

  //         if (getSignedUrlResponse.data.presignedUrl) {
  //           DocumentDownloader.downloadFile(
  //             getSignedUrlResponse.data.presignedUrl,
  //             filename,
  //             fileType
  //           );
  //           if (downloadContentType === 'csv') {
  //             //TO-DO
  //             // AlertMessage('Download has started');
  //           }
  //           dispatch(
  //             downloadsOperations.updateDownload({ id: fileId, status: 'S' })
  //           );
  //         } else {
  //           // onError();
  //         }
  //         // const await axios.get(getSignedUrlResponse.data.uri, {
  //         //   headers: getSignedUrlResponse.data.headers,
  //         // });
  //         // onSuccess({
  //         //   uri: getSignedUrlResponse.data.uri,
  //         //   headers: getSignedUrlResponse.data.headers,
  //         // });
  //       }
  //     } catch (error) {
  //       console.log('download Task failed', error);
  //       //TO-DO
  //       // AlertMessage('Error', 'Download has failed');
  //       dispatch(
  //         downloadsOperations.updateDownload({ id: fileId, status: 'F' })
  //       );
  //       return false;
  //       // throw error;
  //     }
  //   } else {
  //     //TO-DO
  //     // AlertMessage('Error', 'Download has failed');
  //     dispatch(downloadsOperations.updateDownload({ id: fileId, status: 'F' }));
  //   }
  // };

  // handleGRPC = () => {
  //   //@ts-ignore
  //   console.log('entered group creation ', this.msg);
  //   //@ts-ignore
  //   const { group } = this.msg;
  //   // dispatch(groupsOperations.modifyAndUpdateGroups({communityGroup: [group]}));
  // };

  // handleGRPU = () => {
  //   //@ts-ignore
  //   console.log('entered group creation ', this.msg);
  //   //@ts-ignore
  //   const { group } = this.msg;
  //   const { user } = group;

  //   // if (user) {
  //   //   group.name = user.firstName;
  //   // }

  //   const modifiedGroup = {
  //     groupID: group.channelID,
  //     name: group.name,
  //     avatar: group.profile_pic,
  //     updatedAt: moment().valueOf(),
  //   };

  //   // dispatch(groupsOperations.updateGroup(modifiedGroup));
  //   // dispatch(
  //   //   contactsOperations.updateContact({...user, avatar: user.profile_pic}),
  //   // );
  // };

  // handleEXPI = () => {
  //   // console.log('EXPI', this.msg);
  //   // // const dealItem = DealAlerts.byPK(this.msg.dealID);
  //   // // const userObj = User.get()[0];
  //   // // console.log("EXPIDEAL", dealItem, userObj);
  //   // // if (dealItem.owner._id === userObj._id) {
  //   // realmDispatch(
  //   //   updateDealChannelEndDate(
  //   //     this.msg.channelID,
  //   //     Number(this.msg.additionalInfo[0].value),
  //   //     true,
  //   //   ),
  //   // );
  //   // realmDispatch(
  //   //   updateTransaction({
  //   //     channelID: this.msg.channelID,
  //   //     dealStatus: 'cancelled',
  //   //   }),
  //   // );
  //   // }
  // };

  // handleEXPR = () => {
  //   // dispatch(
  //   //   ordersOperations.updateOrder({
  //   //     channelID: this.msg.channelID,
  //   //     dealStatus: 'cancelled',
  //   //   }),
  //   // );
  // };

  // handleMODF = () => {};

  // handleRJCT = () => {};

  // handleINVO = () => {
  //   const { data } = this.msg;
  //   const { workspaceId, userId, invoiceId, status } = data;
  //   dispatch(invoicesOperations.updateInvoice({ id: invoiceId, status }));
  // };

  // handleBATC = () => {
  //   const { data } = this.msg;
  //   if (data.isCompleted) {
  //     dispatch(importOperations.updateImport(data.batch));
  //     const { taskType, status, successfulRecords, linkCount, totalRecords } =
  //       data.batch;
  //     if (
  //       taskType === 'InvoiceMaster' &&
  //       status === 'Completed' &&
  //       successfulRecords > 0
  //     ) {
  //       //TO-DO
  //       // AlertMessage(
  //       //   'Invoice Upload',
  //       //   `Imported ${successfulRecords} number of invoices for ${linkCount} customers. Payment links are sent to ${
  //       //     linkCount > 1 ? 'these' : 'this'
  //       //   } customers`,
  //       //   true,
  //       //   4000
  //       // );
  //     } else if (
  //       taskType === 'DistributorMaster' &&
  //       status === 'Completed' &&
  //       successfulRecords > 0
  //     ) {
  //       //TO-DO
  //       // AlertMessage(
  //       //   'Customer Upload',
  //       //   `Imported ${successfulRecords} number of Customer from the batch of ${totalRecords} records`,
  //       //   true,
  //       //   4000
  //       // );
  //     }
  //   } else {
  //     dispatch(importOperations.addImport(data.batch));
  //   }
  // };

  // handlePAID = () => {};

  // handlePCON = () => {};

  // handleWSMC = () => {
  //   const workspaceId =
  //     this.msg?.data?.principalWorkspaceId || this.msg?.data?.workspaceId;
  //   const isTeamInvite = this.msg?.data?.isTeams ?? false;

  //   if (!workspaceId) return null;
  //   dispatch(workspacesOperations.getWorkspacesFromServer());

  //   if (isTeamInvite) {
  //     dispatch(invitesOperations.getSentTeamInvitesFromServer({ workspaceId }));
  //   } else {
  //     const customerList = {
  //       id: this.msg?.data?.inviteId,
  //       status: 'A',
  //     };
  //     dispatch(invitesOperations.updateCustomer(customerList));
  //   }
  // };

  // handleWSIS = () => {
  //   const isTeamInvite = this.msg?.data?.isTeams ?? false;

  //   if (isTeamInvite) {
  //     dispatch(invitesOperations.getRecievedTeamInvites());
  //     dispatch(
  //       invitesOperations.getSentTeamInvitesFromServer({
  //         workspaceId: this.msg.data.workspaceId,
  //       })
  //     );
  //   } else {
  //     dispatch(invitesOperations.getReceivedPrincipalInvite());
  //   }
  // };

  // handleCLMU = () => {
  //   //@ts-ignore
  //   const { data } = this.msg;
  //   //@ts-ignore
  //   const channelData = channelsOperations.getChannelById(data.channelId);
  //   const members = channelData.members;
  //   const elementsIndex = members.findIndex(
  //     (member) => member.user.id === data.userId
  //   );
  //   const modifiedMembers = [...members];
  //   modifiedMembers[elementsIndex] = {
  //     ...modifiedMembers[elementsIndex],
  //     role: 'admin',
  //   };
  //   const channel = {
  //     id: channelData.id,
  //     members: modifiedMembers,
  //   };
  //   //@ts-ignore
  //   const threadData = threadOperations.getThreadsById(channelData.id);

  //   if (threadData) {
  //     //@ts-ignore
  //     dispatch(threadOperations.updateThread(channel));
  //   } else {
  //     //@ts-ignore
  //     dispatch(channelsOperations.updateChannel(channel));
  //   }
  // };
  // //@ts-ignore
  // handleORDR = () => {};
  // //@ts-ignore
  // handleGRPR = () => {};

  // handleCLMR = async () => {
  //   //@ts-ignore
  //   const { data } = this.msg;
  //   const getChannelData = await dispatch(
  //     threadOperations.getThreadById({
  //       id: data?.channelId,
  //     })
  //   );
  //   if (getChannelData?.data?.channelType === 'TH') {
  //     dispatch(threadOperations.updateThread(getChannelData.data));
  //   } else {
  //     const channel = {
  //       ...getChannelData?.data,
  //       membersCount: getChannelData?.data?.membersCount?.count,
  //     };
  //     dispatch(channelsOperations.updateChannel(channel));
  //     //@ts-ignore
  //     dispatch(workspacesOperations.getWorkspacesFromServer());
  //   }
  // };

  // handleTHMC = () => {
  //   //@ts-ignore
  //   const { data } = this.msg;
  //   //@ts-ignore
  //   const threadData = threadOperations.getThreadsById(data?.channelId);

  //   if (threadData && data) {
  //     const thread = {
  //       ...threadData,
  //       channelName: data.channelName,
  //     };
  //     dispatch(threadOperations.updateThread(thread ?? threadData));
  //   } else {
  //     if (data) {
  //       const thread = {
  //         id: data.channelId,
  //         channelName: data.channelName,
  //         channelType: 'TH',
  //         membersCount: { count: 2 },
  //       };
  //       const linkThread = `/admin/threads/chat?threadChannelID=${data.channelId}`;
  //       //TO-DO
  //       // AlertMessage(
  //       //   'Information',
  //       //   `New thread ${data.channelName} is created`,
  //       //   false,
  //       //   15000,
  //       //   true,
  //       //   linkThread
  //       // );
  //       //@ts-ignore
  //       dispatch(threadOperations.updateThread(thread));
  //     }
  //   }
  // };
  // //@ts-ignore
  // execute = () => {
  //   if (
  //     [
  //       'EXPR',
  //       'EXPI',
  //       'RJCT',
  //       'PAID',
  //       'PCON',
  //       'INVO',
  //       'MODF',
  //       'GRPC',
  //       'GRPR',
  //       'GRPU',
  //       'WSMC',
  //       'WSIS',
  //       'CLMC',
  //       'TMLN',
  //       'VOTC',
  //       'BATC',
  //       'DWLD',
  //       'WSMU',
  //       'WSMR',
  //       'CLMU',
  //       'CLMR',
  //       'ORDR',
  //       'THMC',
  //       //@ts-ignore
  //     ].includes(this.msg.messageType)
  //   ) {
  //     //@ts-ignore
  //     console.log('messageTypeChat', this.msg.messageType);
  //     //@ts-ignore
  //     eval(`this.handle${this.msg.messageType}()`);
  //   }
  // };
}
