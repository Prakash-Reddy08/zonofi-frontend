import { MessageEnvelope, MessageType } from '@zonofi/common';
import {
  ThreadMemberRole,
  CreateIssueThread,
  getUserData,
  getWorkspaceId,
  IssueRole,
  store,
  useAppSelector,
  useCreateIssueThreadMutation,
  getChannelById,
} from '@zonofi/seller-rtk-store';
import { updateMessageOnAction } from '../functions';
import { useEffect } from 'react';
import { usePubNub } from 'pubnub-react';
import { usePublishMessage } from './publish-message';
import { isArray } from 'lodash';

export const useCreateIssueThread = (
  envelope: MessageEnvelope,
  navigateToIssueThread: (threadId?: string) => void
) => {
  const pubnub = usePubNub();
  const { publishMessage } = usePublishMessage();
  const [createIssue, response] = useCreateIssueThreadMutation();
  const { channel = '', message } = envelope || {};
  const { text, type, _id: msgId } = message || {};
  const currentChannel = useAppSelector(getChannelById(channel));
  const workspaceId = getWorkspaceId(store.getState());
  const { sellerWorkspaceId, customerId = '' } = currentChannel || {};
  const { inviteId = '' } = getUserData(store.getState());
  const selfMember = {
    inviteId,
    role: ThreadMemberRole.ADMIN,
    issueRole: IssueRole.WATCHER,
  };
  const payload: CreateIssueThread = {
    sellerWorkspaceId: sellerWorkspaceId || workspaceId,
    message: text || type,
    messageId: msgId,
    channelId: channel,
    entityType: [
      MessageType.ORDER,
      MessageType.INVOICE,
      MessageType.PAYMENT,
    ].includes(type)
      ? type
      : undefined,
  };

  const issueByDistributor = () => {
    createIssue(payload);
  };

  const issueFromCustomerThread = (teamMembers: string[]) => {
    const members = teamMembers.map((memberId) => ({
      inviteId: memberId,
      role: ThreadMemberRole.MEMBER,
      issueRole: IssueRole.WATCHER,
    }));

    createIssue({
      ...payload,
      customerId: customerId,
      teamMembers: [...members, selfMember],
    });
  };

  const issueByTeam = (customers: string[], teamMembers: string[]) => {
    const members = teamMembers.map((memberId) => ({
      inviteId: memberId,
      role: ThreadMemberRole.MEMBER,
      issueRole: IssueRole.WATCHER,
    }));

    createIssue({
      ...payload,
      customerInviteIds: customers,
      teamMembers: [...members, selfMember],
    });
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      try {
        if (!isArray(response.data)) {
          const { channel, timetoken } = envelope || {};
          const threadId = response.data.id;
          const updatedMessage = updateMessageOnAction('issue', envelope);
          publishMessage({ channelId: threadId, message: updatedMessage });
          pubnub.addMessageAction({
            channel: channel || '',
            messageTimetoken: timetoken as string,
            action: { type: 'thread', value: threadId },
          });
          navigateToIssueThread(threadId);
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, [response]);

  return {
    issueByDistributor,
    issueFromCustomerThread,
    issueByTeam,
    isIssueLoading: response.isLoading,
    isIssueError: response.isError,
  };
};
