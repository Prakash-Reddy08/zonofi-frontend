import React, { forwardRef, Ref } from 'react';
import { SalesHomeModalGroupRef } from '../types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import {
  ChannelMemberInviteModal,
  TeamInviteWelcomeModal,
} from '../auth-stack';
import { getFormattedName, useMemberInvite } from '../helpers';
import { isEmpty } from 'lodash';
import {
  dispatch,
  getChannelMemberInvite,
  getUserData,
  getWorkspace,
  getWorkspaceId,
  updateUser,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { SalesClockinModal } from './sales-clockin-modal';

interface Props {}

export const SalesHomeModalGroup = forwardRef<SalesHomeModalGroupRef, Props>(
  (props, ref) => {
    // refs
    const teamInviteWecomeRef = React.useRef<BottomSheetModal>(null);
    const memberInviteWecomeRef = React.useRef<BottomSheetModal>(null);
    const salesClockinRef = React.useRef<BottomSheetModal>(null);
    const workspaceId = useAppSelector(getWorkspaceId);
    // state
    const userData = useAppSelector(getUserData);
    const userName = getFormattedName(userData?.firstName || '');
    const workspace = useAppSelector(getWorkspace);
    const channelMemberInviteUrl = useAppSelector(getChannelMemberInvite);

    //  hooks
    const { acceptInviteResponse, getChannelNameResponse, handleInviteAccept } =
      useMemberInvite(
        memberInviteWecomeRef,
        !isEmpty(channelMemberInviteUrl?.channelId)
          ? channelMemberInviteUrl?.channelId || ''
          : '',
        userData?.inviteId || '',
        workspaceId,
        workspaceId,
        true,
        ''
      );

    React.useImperativeHandle(ref, () => ({
      showTeamInviteModal: () => teamInviteWecomeRef.current?.present(),
      showChannelInviteModal: () => memberInviteWecomeRef.current?.present(),
      showClockinModal: () => salesClockinRef.current?.present(),
    }));

    // handlers
    const onTeamInviteOkayPress = () => {
      dispatch(
        updateUser({
          ...userData,
          newUser: false,
        })
      );
      teamInviteWecomeRef.current?.close();
    };

    return (
      <>
        <TeamInviteWelcomeModal
          ref={teamInviteWecomeRef}
          userName={userName}
          workspaceName={getFormattedName(workspace?.spaceName || '')}
          onOkayPress={onTeamInviteOkayPress}
        />

        <ChannelMemberInviteModal
          ref={memberInviteWecomeRef}
          channelName={getChannelNameResponse?.data?.channelName || ''}
          isLoading={acceptInviteResponse.isLoading}
          onClose={() => memberInviteWecomeRef.current?.close()}
          handleInviteAccept={handleInviteAccept}
        />
        <SalesClockinModal ref={salesClockinRef} />
      </>
    );
  }
);
