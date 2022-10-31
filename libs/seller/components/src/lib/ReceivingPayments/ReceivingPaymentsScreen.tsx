import React from 'react';
import { connect, ConnectedProps } from 'react-redux';
import {
  userOperations,
  receivePaymentsOperations,
  invitesOperations,
} from '@zonofi/seller-store';
import { ReceivingPaymentsScreen } from './ReceivingPayments';

interface Props extends PropsFromRedux {}

const ReduxContainerReceivingPaymentsScreen = (props: Props) => {
  const {
    workspaceId,
    getReceivePaymentsList,
    teamInvitesList,
    getTeamInvite,
    userId,
  } = props;
  return (
    <ReceivingPaymentsScreen
      workspaceId={workspaceId}
      getReceivePaymentsList={getReceivePaymentsList}
      teamInvitesList={teamInvitesList}
      getTeamInvite={getTeamInvite}
      userId={userId}
    />
  );
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceId = user?.workspaceId ?? '';
  const teamInvitesList = invitesOperations.getAllSentTeamInvitesInWorkspace();
  return {
    workspaceId: workspaceId,
    teamInvitesList,
    userId: user?.id,
  };
};

const mapDispatchToProps = {
  getReceivePaymentsList: receivePaymentsOperations.getReceivePaymentsList,
  getTeamInvite: invitesOperations.getSentTeamInvitesFromServer,
};

const ReduxConnector = connect(mapStateToProps, mapDispatchToProps);

type PropsFromRedux = ConnectedProps<typeof ReduxConnector>;

export default ReduxConnector(ReduxContainerReceivingPaymentsScreen);
