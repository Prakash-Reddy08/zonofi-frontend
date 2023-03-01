import { TimeLine } from '@zonofi/seller-components';
import {
  eventsOperations,
  useAppSelector,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import {getEvents as getAllEvents, store} from '@zonofi/seller-rtk-store'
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

export const CommunicationWebAppScreen: React.FC<
  CommunicationWebAppScreen
> = () => {
  const tokens = useAppSelector(authenticationTokenOperations.getTokens);
  const getEvents = eventsOperations.getEventsFromServer;
  const user = userOperations.getUser();
  const workspace = workspacesOperations.getWorkspaceById(user?.workspaceId);
  const workspaceId = user?.workspaceId ?? '';
  const events = useAppSelector(() => getAllEvents(store.getState()))

  console.log(getEvents, events, workspace, 'timeline');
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
          <View
            style={{
              width: '33%',
              height: '100%',
              marginHorizontal: '1%',
              position: 'absolute',
              right: '0.5%',
            }}
          >
            <TimeLine
              getEvents={getEvents}
              workSpaceId={workspace?.id}
              events={events}
              workspaceObject={workspace}
            />
          </View>
        </View>
      </Suspense>
    </View>
  );
};

export default CommunicationWebAppScreen;
