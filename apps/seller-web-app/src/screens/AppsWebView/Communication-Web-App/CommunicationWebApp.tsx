import { TimeLine } from '@zonofi/seller-components';
import {
  useAppSelector,
  getToken,
  getSelectedPrincipalAccount,
  useLazyGetEventsQuery,
  getWorkspace,
  getEvents,
  getChannelNavigation,
  getLinkedWorkspaces,
} from '@zonofi/seller-rtk-store';
import React, { Suspense, useEffect, useState, useContext } from 'react';
import { View } from 'react-native';
import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import { useNavigation } from '@react-navigation/native';

const CommunicationWebApp = React.lazy(
  () => import('communication-web-app/Module')
);

const CommerceWebApp = React.lazy(
  async () => await import('commerce-web-app/Module')
);

export const CommunicationWebAppScreen: React.FC = () => {

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tokens = useAppSelector(getToken);
  const [getTimelineEvents] = useLazyGetEventsQuery();
  const workspace = useAppSelector(getWorkspace);
  const events = useAppSelector(getEvents);
  const channelsNav = useAppSelector(getChannelNavigation);
  const navigation = useNavigation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const linkedWorkspace = useAppSelector(getLinkedWorkspaces)?.find(
    (x) => x.id === selectedPrincipal?.id
  );
  const [showTimeLine, setShowTimeLine] = useState(true);

  useEffect(() => {
    if (channelsNav === 'ordersList') {
      // @ts-ignore
      navigation.navigate('principal', { screen: 'order' });
    } else if (channelsNav === 'claimsList') {
      // @ts-ignore
      navigation.navigate('principal', { screen: 'claims' });
    }
    setShowTimeLine(channelsNav !== 'claim' && channelsNav !== 'order');
  }, [channelsNav]);

  return (
   

    <View style={{ flex: 1, backgroundColor: theme.communication.containerBg }}>
      <Suspense
        fallback={
          <View style={{ height: '100vh' }}>
            <LoadingSpinner size={'large'} />
          </View>
        }
      >
        <View style={{ flexDirection: 'row', height: '100vh' }}>
          <View style={{ width: showTimeLine ? '60vw' : '95vw', zIndex: 999 }}>
            {channelsNav === 'order' ? (
              <CommerceWebApp
                token={tokens}
                clientWorkspaceId={linkedWorkspace?.clientWorkspaceId}
                //@ts-ignore
                transactionType={'C'}
                inviteId={selectedPrincipal?.inviteId}
                principalId={selectedPrincipal?.id}
                principalWorkspaceId={linkedWorkspace?.principalWorkspaceId}
              />
            ) : (
             
              <CommunicationWebApp workspaceId={workspace.id} tokens={tokens} />
            )}
          </View>
          {/* {showTimeLine && (
            <View>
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
            <CommunicationWebApp workspaceId={workspace.id} tokens={tokens} />
            </View>
          )} */}
          {showTimeLine && (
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
          )}
        </View>
      </Suspense>
    </View>
  );
};

export default CommunicationWebAppScreen;
