import React, { useEffect, useState } from 'react';
import { View, StatusBar } from 'react-native';
import SuccessScreen from './SuccessScreen';
import {
  dispatch,
  getAllSessionData,
  getWorkspace,
  getWorkspaces,
  selectWorkspace,
  useAppSelector,
  useLazyGetWorkspaceQuery,
  writeSessionData,
} from '@zonofi/seller-rtk-store';

const SuccessWorkspace = (props: { workspaceId: string }) => {
  const { workspaceId } = props;
  const [fetchWorkspace, response] = useLazyGetWorkspaceQuery();
  const workspaceData = useAppSelector(getWorkspaces);
  const workspace = useAppSelector(getWorkspace);
  const sessionData = getAllSessionData();
  const isWorkspaceCreationFlowInApp =
    sessionData?.session?.isWorkspaceCreationFlowInApp ?? false;

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    buildData();
  }, []);

  const buildData = () => {
    setIsLoading(true);
    fetchWorkspace();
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
    dispatch(selectWorkspace(workspaceData.find((x) => x.id === workspaceId)));

    if (isWorkspaceCreationFlowInApp) {
      // if (!isWeb()) {
      //   navigation.popToTop();
      //   navigation.jumpTo('App');
      // } else {
      dispatch(
        writeSessionData({
          param: 'isWorkspaceCreationFlowInApp',
          value: false,
        })
      );
      // }
    } else {
      dispatch(
        writeSessionData({
          param: 'isSuccess',
          value: false,
        })
      );
    }
  };

  const description =
    'The workspace helps you organize the communication and transactions in your firm in one central space and also collaborate and share it with your team more effectively';
  return (
    <>
      <StatusBar backgroundColor={'#00c17f'} />
      <View style={{ flex: 1 }}>
        <SuccessScreen
          isLoading={isLoading}
          title={workspace?.spaceName}
          description={description}
          onClick={onClick}
        />
      </View>
    </>
  );
};

export default SuccessWorkspace;
