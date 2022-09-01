import React, {useEffect} from 'react';
import {View, Dimensions, Text, TouchableOpacity} from 'react-native';
import {
  getPathFromState,
  useLinkTo,
  useNavigationState,
  useRoute,
} from '@react-navigation/native';
import LinearGradient from 'react-native-linear-gradient';
import ChequeBookPartyList from '../../../../Features/ChequeBook/ChequeBookPartyList/index.web';
import {workspacesOperations} from '../../../../State/Ducks/Workspaces';
import {userOperations} from '../../../../State/Ducks/User';
import {linkedWorkspacesOperations} from '../../../../State/Ducks/LinkedWorkspaces';
import {connect} from 'react-redux';
import {channelsOperations} from '../../../../State/Ducks/Channels';
import WorkspaceContainer from '../../../../Features/Workspace';

const ChequeBookPartyListLayout = (props) => {
  const {width, height} = Dimensions.get('window');
  console.log('dim', width, height);
  const linkTo = useLinkTo();
  const route = useRoute();
  const channelID = route?.params?.channelID ?? '';
  console.log('route in chats layout', route);
  const state = useNavigationState((state) => state);
  let params = getPathFromState(state);
  let isIpad = false;
  if (width < 1024) {
    isIpad = true;
  }

  return (
    <View style={{flex: 1}}>
      <View style={{flexDirection: 'row', flex: 1}}>
        <LinearGradient
          colors={['#21222b', '#000000']}
          start={{y: 0.0, x: 0.0}}
          end={{y: 1.0, x: 0.0}}
          style={{
            flex: 1,
          }}>
          <ChequeBookPartyList />
        </LinearGradient>
      </View>
    </View>
  );
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  const recentlyViewedChannelId = workspaceData?.recentlyViewedChannelId ?? '';

  return {
    user,
    recentlyViewedChannelId,
    workspaceData,
    principals:
      workspaceData?.principals && workspaceData?.principals.length
        ? linkedWorkspacesOperations.getLinkedWorkspacesById(
            workspaceData.principals,
          )
        : [],
  };
};

const mapDispatchToProps = {
  updateRecentlyViewedChannelInWorkspace:
    workspacesOperations.updateRecentlyViewedChannelInWorkspace,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(ChequeBookPartyListLayout);
