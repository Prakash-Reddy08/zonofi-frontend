import React, { useEffect, useState } from 'react';
import { View, StatusBar } from 'react-native';
import SuccessScreen from './SuccessScreen';
import {
  dispatch,
  getWorkspaces,
  useAppSelector,
  useLazyGetWorkspaceQuery,
  writeSessionData,
} from '@zonofi/seller-rtk-store';

const SuccessInviteScreen = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [fetchWorkspaces, response] = useLazyGetWorkspaceQuery();
  const workspaceData = useAppSelector(getWorkspaces);
  useEffect(() => {
    buildData();
  }, []);

  const buildData = () => {
    setIsLoading(true);
    fetchWorkspaces();
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      onSuccess();
    }
  }, [response]);

  const onSuccess = () => {
    setIsLoading(false);
  };

  const onClick = () => {
    dispatch(
      writeSessionData({
        param: 'isSuccess',
        value: false,
      })
    );
  };

  const title = workspaceData[0]?.spaceName ?? '';

  const description =
    'With the shared workspace with your team, collaboration and communication with the other team members is more effective.';
  return (
    <>
      <StatusBar backgroundColor={'#00c17f'} />
      <View style={{ flex: 1 }}>
        <SuccessScreen
          isLoading={isLoading}
          title={title}
          description={description}
          onClick={onClick}
        />
      </View>
    </>
  );
};

export default SuccessInviteScreen;
