import { TimeLine } from '@zonofi/seller-components';
import {
  useAppSelector,
  getToken,
  getUserData,
  useLazyGetEventsQuery,
  getWorkspace,
  getEvents,
} from '@zonofi/seller-rtk-store';
import React, { Suspense } from 'react';
import { View } from 'react-native';
import { LoadingSpinner } from '@zonofi/shared';

const CommunicationWebApp = React.lazy(
  () => import('communication-web-app/Module')
);

export const CommunicationWebAppScreen: React.FC = () => {
  const tokens = useAppSelector(getToken);
  const [getTimelineEvents] = useLazyGetEventsQuery();
  const user = useAppSelector(getUserData);
  const workspace = useAppSelector(getWorkspace);
  const events = useAppSelector(getEvents);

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
            <CommunicationWebApp workspaceId={workspace.id} tokens={tokens} />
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
              getEvents={getTimelineEvents}
              workSpaceId={workspace.id}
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
