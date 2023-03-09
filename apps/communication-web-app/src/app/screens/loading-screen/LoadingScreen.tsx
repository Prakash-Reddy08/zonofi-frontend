import {
  useLazyGetUserQuery,
  useLazyGetWorkspaceQuery,
  getSelectedWorkspaceId,
  useAppSelector
} from '@zonofi/seller-rtk-store';
import { usePubNubService } from '@zonofi/seller-utilities';
import { GradientView, LoadingSpinner } from '@zonofi/shared';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useNavigate } from 'react-router-dom';
import _ from 'lodash';

interface LoadingScreenProps { }

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ }) => {
  const navigate = useNavigate();
  const [fetchUser] = useLazyGetUserQuery();
  const [fetchWorkspace] = useLazyGetWorkspaceQuery();
  const { addListenersAndSubscribers } = usePubNubService();
  const [loading, setLoading] = React.useState(true);
  const workspaceId = useAppSelector(getSelectedWorkspaceId);

  const fetchUserAndWorkspace = async () => {
    const user = await fetchUser().unwrap();
    if (user && user.token) {
      const workspaces = await fetchWorkspace().unwrap();
      if (!_.isEmpty(workspaces)) {
        const selectedWorkspace = workspaces?.find((x) => x.id === workspaceId);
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
    <GradientView>
      {loading ? (
        <View style={styles.loading}>
          <LoadingSpinner size={'large'} />
        </View>
      ) : (
        <View>
          <Text>There's seems to be some problem.</Text>
        </View>
      )}
    </GradientView>
  );
};

const styles = StyleSheet.create({
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
