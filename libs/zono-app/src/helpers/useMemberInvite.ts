import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useFetchChannelDetails } from './useFetchChannelDetails';
import {
  AcceptChannelInviteRequest,
  useAcceptChannelInviteMutation,
  useGetChannelNameMutation,
} from '@zonofi/seller-rtk-store';
import { ZONOAPPROUTES } from '../constants';
import { isEmpty } from 'lodash';

export const useMemberInvite = (
  ref: any,
  memberInviteUrl: string,
  userData: string,
  workspaceId: string,
  sellerWorkspaceId: string,
  isSalesRoleEnabled: boolean,
  principalWorkspaceId?: string
) => {
  const navigation = useNavigation();

  const [getChannelName, getChannelNameResponse] = useGetChannelNameMutation();
  const [acceptInvite, acceptInviteResponse] = useAcceptChannelInviteMutation();

  const { fetchChannelDetails } = useFetchChannelDetails();
  useEffect(() => {
    if (!isEmpty(memberInviteUrl)) {
      getChannelName({
        channelId: memberInviteUrl,
        sellerWorkspaceId,
        workspaceId,
        inviteId: userData || '',
      });
    }
  }, [memberInviteUrl]);

  const handleInviteAccept = () => {
    let payload: AcceptChannelInviteRequest = {
      inviteId: userData,
      workspaceId,
      channelId: memberInviteUrl,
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
      fetchChannelDetails(
        memberInviteUrl,
        workspaceId,
        sellerWorkspaceId,
        () => {
          ref.current?.close();
          //@ts-ignore
          navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
            screen: ZONOAPPROUTES.CONVERSATION_SCREEN,
          });
        }
      );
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
