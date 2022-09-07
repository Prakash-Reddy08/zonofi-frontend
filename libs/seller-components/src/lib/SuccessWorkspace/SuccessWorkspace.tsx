import React, { useEffect, useState } from 'react';
import { View, StatusBar } from 'react-native';
import { connect } from 'react-redux';
import { useTheme } from 'react-native-paper';

import { workspacesOperations } from '../../State/Ducks/Workspaces';
import { sessionOperations } from '../../State/Ducks/Session';
import { dispatch } from '../../App';
import { userOperations } from '../../State/Ducks/User';
import { WorkspacePayload } from '../../State/Ducks/Workspaces/Types';
import SuccessScreen from './SuccessScreen';
import { useLinkTo } from '@react-navigation/native';
import { isWeb } from '../../Common/Utils/config';

interface Props {
  getWorkspaces: (arg1) => void;
  switchWorkspace: (arg1) => void;
  workspaceData: WorkspacePayload;
  isWorkspaceCreationFlowInApp: boolean;
  navigation: any;
  workspaceId: string;
}

const SuccessWorkspace = (props: Props) => {
  const theme: any = useTheme();
  const { colors } = theme;
  const {
    getWorkspaces,
    workspaceData,
    isWorkspaceCreationFlowInApp,
    navigation,
    workspaceId,
  } = props;

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    buildData();
  }, []);

  const buildData = () => {
    setIsLoading(true);
    getWorkspaces({ successCallBack: onSuccess });
  };

  const onSuccess = () => {
    setIsLoading(false);
  };

  const onClick = () => {
    props.switchWorkspace(workspaceId);

    if (isWorkspaceCreationFlowInApp) {
      // if (!isWeb()) {
      //   navigation.popToTop();
      //   navigation.jumpTo('App');
      // } else {
      dispatch(
        sessionOperations.writeSessionData({
          param: 'isWorkspaceCreationFlowInApp',
          value: false,
        })
      );
      // }
    } else {
      dispatch(
        sessionOperations.writeSessionData({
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
          title={workspaceData?.spaceName}
          description={description}
          onClick={onClick}
        />
      </View>
    </>
  );
};

const mapStateToProps = ({ sessionData }, props) => {
  const { workspaceId } = props;

  let user = userOperations.getUser();
  let workspaceData = workspacesOperations.getWorkspaceById(workspaceId);
  const isWorkspaceCreationFlowInApp =
    sessionData?.session?.isWorkspaceCreationFlowInApp ?? false;
  return {
    workspaceData: workspaceData,
    isWorkspaceCreationFlowInApp,
    workspaceId,
  };
};

const mapDispatchToProps = {
  getWorkspaces: workspacesOperations.getWorkspacesFromServer,
  switchWorkspace: workspacesOperations.switchWorkspace,
};

export default connect(mapStateToProps, mapDispatchToProps)(SuccessWorkspace);
