import React, { useContext } from 'react';
import {
  getUserData,
  useAppSelector,
  useLazyGetUserQuery,
  useLazyGetWorkspaceQuery,
} from '@zonofi/seller-rtk-store';
import { usePubNubService } from '@zonofi/seller-utilities';
import { GradientView, LinearGradientCard, LoadingSpinner, ThemeContext } from '@zonofi/shared';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';

export const LoadingScreen: React.FC = () => {
  const navigate = useNavigate();
  // const [fetchUser] = useLazyGetUserQuery();
  const [fetchWorkspace] = useLazyGetWorkspaceQuery();
  const { addListenersAndSubscribers } = usePubNubService();
  const [loading, setLoading] = React.useState(true);
  const user = useAppSelector(getUserData);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;


  const fetchUserAndWorkspace = async () => {
    // const user = await fetchUser().unwrap();
    if (user && user.token) {
      const workspaces = await fetchWorkspace().unwrap();
      if (!_.isEmpty(workspaces)) {
        const selectedWorkspace = workspaces[0];
        if (selectedWorkspace && !_.isEmpty(selectedWorkspace?.channels)) {
          const channels = selectedWorkspace?.channels;
          const generalChannel = channels.find(
            (val) => val.channelName === 'General'
          );
          let channelId: string;
          if (!_.isUndefined(generalChannel)) {
            channelId = generalChannel.id;
            setTimeout(() => {
              setLoading(false);
              navigate(`/admin/communication/channels?channelId=${channelId}`);
            }, 200);
          } else {
            channelId = channels[0].id;
            setTimeout(() => {
              setLoading(false);
              navigate(`/admin/communication/channels?channelId=${channelId}`);
            }, 200);
          }
        }
      } else {
        setLoading(false);
      }
    }
  };

  React.useEffect(() => {
    addListenersAndSubscribers();
    fetchUserAndWorkspace();
  }, []);

  return (
    <LinearGradientCard>
      {loading ? (
        <View style={{ height: '100vh' }}>
          <View
            style={{
              borderWidth: 1,
              borderColor: theme?.table?.highlight,
              backgroundColor: theme.table.highlight,
              marginHorizontal: 10,

            }}
          ></View>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <View>
          <Text>There's seems to be some problem.</Text>
        </View>
      )}
    </LinearGradientCard>
  );
};

