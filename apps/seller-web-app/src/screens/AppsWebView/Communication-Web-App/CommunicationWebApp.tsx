import { TimeLine } from '@zonofi/seller-components';
import {
  eventsOperations,
  store,
  useAppSelector,
  userOperations,
} from '@zonofi/seller-store';
import { authenticationTokenOperations } from '@zonofi/seller-store';
import React, { Suspense } from 'react';
import { Text, View } from 'react-native';
import { connect } from 'react-redux';
const CommunicationWebApp = React.lazy(
  () => import('communication-web-app/Module')
);

interface CommunicationWebAppScreen {
  getEvents: any;
  workspace: any;
  events: any;
}

export const CommunicationWebAppScreen: React.FC<CommunicationWebAppScreen> = ({
  getEvents,
  workspace,
  events,
}) => {
  const tokens = useAppSelector(authenticationTokenOperations.getTokens);
  return (
    <Suspense fallback={<Text>...LOADING</Text>}>
      <View style={{ flex: 1, backgroundColor: 'black', height: 600 }}>
        <CommunicationWebApp passedValue={234} tokens={tokens} />
      </View>
    </Suspense>
  );
};

const mapDispatchToProps = {
  getEvents: eventsOperations.getEventsFromServer,
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  //@ts-ignore
  const workspace = workspacesOperations.getWorkspaceById(user?.workspaceId);
  const workspaceId = user?.workspaceId ?? '';
  const events = eventsOperations.getAllEventsInWorkspace({ workspaceId });

  return {
    workspace: workspace,
    events: events,
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(CommunicationWebAppScreen);
