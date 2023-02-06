import { TimeLine } from '@zonofi/seller-components';
import {
  eventsOperations,
  useAppSelector,
  userOperations,
} from '@zonofi/seller-store';
import { authenticationTokenOperations } from '@zonofi/seller-store';
import React, { Suspense } from 'react';
import { View } from 'react-native';
import { connect } from 'react-redux';
import { LoadingSpinner } from '@zonofi/shared';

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
    <View style={{ flex: 1, backgroundColor: '#21222B' }}>
      <Suspense
        fallback={
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        }
      >
        <View style={{ flexDirection: 'row', height: '100vh' }}>
          <View style={{ width: '60vw', zIndex: 999 }}>
            <CommunicationWebApp passedValue={234} tokens={tokens} />
          </View>
          <TimeLine
            getEvents={getEvents}
            workSpaceId={workspace?.id}
            events={events}
            workspaceObject={workspace}
          />
        </View>
      </Suspense>
    </View>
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
