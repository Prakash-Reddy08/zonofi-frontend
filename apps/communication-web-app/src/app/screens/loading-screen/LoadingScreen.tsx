import { retry } from '@reduxjs/toolkit/dist/query';
import {
  dispatch,
  getToken,
  updateToken,
  useLazyGetUserQuery,
  useLazyGetWorkspaceQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector, usePubNubService } from '@zonofi/seller-utilities';
import { GradientView, LoadingSpinner } from '@zonofi/shared';
import React from 'react';
import { Text, View } from 'react-native';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

interface LoadingScreenProps {}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({}) => {
  const params = useParams();
  const params112 = useSearchParams();
  const navigate = useNavigate();
  const appToken = useAppSelector(getToken);
  const [fetchUser] = useLazyGetUserQuery();
  const [fetchWorkspace, response] = useLazyGetWorkspaceQuery();
  const { addListenersAndSubscribers } = usePubNubService();

  const [loading, setLoading] = React.useState(true);

  const { token } = params;
  React.useEffect(() => {
    if (token) {
      addListenersAndSubscribers();
      console.log(token, params, params112, 'TOKEN');
      dispatch(updateToken(token));
    }
  }, []);

  const fetchUserAndWorkspace = async () => {
    const response = await fetchUser().unwrap();
    console.log('user', response, 'heooo');
    fetchWorkspace()
      .unwrap()
      .then((val) => {
        setLoading(false);
        navigate('/channels');
      })
      .catch((err) => console.log(err, 'error'));
  };

  React.useEffect(() => {
    console.log(appToken, 'APPTOKEN');
    if (appToken) {
      fetchUserAndWorkspace();
    }
  }, [appToken]);

  return (
    <GradientView>
      {loading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <View>
          <Text>THE</Text>
        </View>
      )}
    </GradientView>
  );
};
