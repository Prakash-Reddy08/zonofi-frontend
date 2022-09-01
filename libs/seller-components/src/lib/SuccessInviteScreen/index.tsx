import React, {useEffect, useState} from 'react';
import {View, StatusBar} from 'react-native';
import {connect} from 'react-redux';
import {useTheme} from 'react-native-paper';
import {workspacesOperations} from '../../State/Ducks/Workspaces';
import {sessionOperations} from '../../State/Ducks/Session';
import {dispatch} from '../../App';
import SuccessScreen from './SuccessScreen';
import {WorkspacePayload} from '../../State/Ducks/Workspaces/Types';

interface Props {
  getWorkspaces: (arg1) => void;
  workspaceData: WorkspacePayload[];
}

const SuccessInviteScreen = (props: Props) => {
  const theme: any = useTheme();
  const {colors} = theme;
  const {getWorkspaces, workspaceData} = props;
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    buildData();
  }, []);

  const buildData = () => {
    setIsLoading(true);
    getWorkspaces({successCallBack: onSuccess});
  };

  const onSuccess = () => {
    setIsLoading(false);
  };

  const onClick = () => {
    dispatch(
      sessionOperations.writeSessionData({
        param: 'isSuccess',
        value: false,
      }),
    );
  };
 
  const title = workspaceData[0]?.spaceName ?? ''

  const description =
    'With the shared workspace with your team, collaboration and communication with the other team members is more effective.';
  return (
    <>
      <StatusBar backgroundColor={'#00c17f'} />
      <View style={{flex: 1}}>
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

const mapStateToProps = () => {
  let workspaceData = workspacesOperations.getAllWorkspaces();
  return {
    workspaceData: workspaceData,
  };
};

const mapDispatchToProps = {
  getWorkspaces: workspacesOperations.getWorkspacesFromServer,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(SuccessInviteScreen);
