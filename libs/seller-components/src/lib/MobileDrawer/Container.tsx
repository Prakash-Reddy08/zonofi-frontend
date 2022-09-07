import React from 'react';
import { connect } from 'react-redux';
import { userOperations } from '../../State/Ducks/User';

import { workspacesOperations } from '../../State/Ducks/Workspaces';
import MobileDrawer from './MobileDrawer';
import EventsDrawer from './EventsDrawer';

const Container = (props) => {
  if (props?.screen === 'home') {
    return <EventsDrawer />;
  }

  return <MobileDrawer {...props} />;
};

const mapStateToProps = (props) => {
  const { sessionData } = props;
  const user = userOperations.getUser();
  const workspaceId = user.workspaceId;
  const workspaces = workspacesOperations.getAllWorkspaces();
  const workspaceData = workspacesOperations.getWorkspaceById(workspaceId);
  const workspaceTitle = workspaceData?.spaceName || '';

  return {
    workspaces,
    workspaceId,
    workspaceTitle,
    sessionData: sessionData.session,
    userfirstName: user.firstName,
    mobile: user.mobile
  };
};

export default connect(mapStateToProps)(Container);
