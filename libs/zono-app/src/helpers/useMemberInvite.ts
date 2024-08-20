import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import {
  AcceptChannelInviteRequest,
  useAcceptChannelInviteMutation,
  useGetChannelNameMutation,
} from '@zonofi/seller-rtk-store';
import { ZONOAPPROUTES } from '../constants';
import { isEmpty } from 'lodash';
import { useGetChannelDetails } from '@zonofi/chats-native';

export const useMemberInvite = (
  ref: any,
  channelMemberInviteUrlID: string,
  userData: string,
  workspaceId: string,
  sellerWorkspaceId: string,
  isSalesRoleEnabled: boolean,
  principalWorkspaceId?: string
) => {
  const navigation = useNavigation();

  const [getChannelName, getChannelNameResponse] = useGetChannelNameMutation();
  const [acceptInvite, acceptInviteResponse] = useAcceptChannelInviteMutation();

  const { getChannelDetails } = useGetChannelDetails({
    onSuccess: () => {
      ref.current?.close();
      //@ts-ignore
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
      });
    },
  });

  useEffect(() => {
    if (!isEmpty(channelMemberInviteUrlID)) {
      getChannelName({
        channelId: channelMemberInviteUrlID,
        sellerWorkspaceId,
        workspaceId,
        inviteId: userData || '',
      });
    }
  }, [channelMemberInviteUrlID]);

  const handleInviteAccept = () => {
    let payload: AcceptChannelInviteRequest = {
      inviteId: userData,
      workspaceId,
      channelId: channelMemberInviteUrlID,
      sellerWorkspaceId,
    };
    if (!isSalesRoleEnabled) {
      payload = {
        ...payload,
        principalWorkspaceId: principalWorkspaceId,
      };
    }
    acceptInvite(payload);
  };

  useEffect(() => {
    if (acceptInviteResponse.isSuccess) {
      getChannelDetails(channelMemberInviteUrlID);
    }
    if (getChannelNameResponse.isSuccess) {
      ref.current?.present();
    }
  }, [getChannelNameResponse, acceptInviteResponse]);

  return {
    acceptInviteResponse,
    getChannelNameResponse,
    handleInviteAccept,
  };
};
