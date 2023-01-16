import { retry } from '@reduxjs/toolkit/dist/query';
import {
  dispatch,
  getSellerWebAppTokens,
  getToken,
  updateToken,
  useLazyGetUserQuery,
  useLazyGetWorkspaceQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector, usePubNubService } from '@zonofi/seller-utilities';
import { GradientView, LoadingSpinner } from '@zonofi/shared';
import React from 'react';
import { Button, Text, View } from 'react-native';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { store as sellerStore } from '@zonofi/seller-store';

interface LoadingScreenProps {}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({}) => {
  // const params = useParams();
  // const params112 = useSearchParams();
  const navigate = useNavigate();
  const appTokens = useAppSelector(getSellerWebAppTokens);
  const [fetchUser] = useLazyGetUserQuery();
  const [fetchWorkspace, response] = useLazyGetWorkspaceQuery();
  const { addListenersAndSubscribers } = usePubNubService();

  const [loading, setLoading] = React.useState(true);

  // const { token } = params;

  const fetchUserAndWorkspace = async () => {
    const response = await fetchUser().unwrap();
    console.log(response, 'RESSSS');
    fetchWorkspace()
      .unwrap()
      .then((val) => {
        console.log(val, 'RESSSSPONSE');
        // setLoading(false);
        // navigate('/admin/communication/channels');
      })
      .catch((err) => console.log(err, 'error'));
  };

  React.useEffect(() => {
    addListenersAndSubscribers();
    fetchUserAndWorkspace();
  }, []);

  // React.useEffect(() => {
  //   console.log(appTokens, 'APPTOKEN');
  //   if (appTokens.token) {
  //     updateToken(appTokens.token);
  //     addListenersAndSubscribers();
  //     // fetchUserAndWorkspace();
  //   }
  // }, [appTokens]);

  return (
    <GradientView>
      {loading ? (
        <View>
          {/* <LoadingSpinner size={'large'} /> */}
          <Button
            title="PRESS"
            onPress={() => {
              navigate('/admin/communication/channels');
            }}
          />
        </View>
      ) : (
        <View>
          <Text>THE</Text>
        </View>
      )}
    </GradientView>
  );
};
