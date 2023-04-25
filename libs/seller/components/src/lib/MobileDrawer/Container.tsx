import React from 'react';
import { connect } from 'react-redux';

// removed seller store

// import { userOperations, workspacesOperations } from '@zonofi/seller-store';
import EventsDrawer from './EventsDrawer';

const Container = (props) => {
  // if (props?.screen === 'home') {
  return <EventsDrawer />;
  // }

  // return <MobileDrawer {...props} />;
};

const mapStateToProps = (props) => {
  // const { sessionData } = props;
  // const user = userOperations.getUser();
  // const workspaceId = user.workspaceId;
  // //@ts-ignore
  // const workspaces = workspacesOperations.getAllWorkspaces();
  // //@ts-ignore
  // const workspaceData = workspacesOperations.getWorkspaceById(workspaceId);
  // const workspaceTitle = workspaceData?.spaceName || '';

  // return {
  //   workspaces,
  //   workspaceId,
  //   workspaceTitle,
  //   sessionData: sessionData.session,
  //   userfirstName: user.firstName,
  //   mobile: user.mobile,
  // };
};

export default connect(mapStateToProps)(Container);
