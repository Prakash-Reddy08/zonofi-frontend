import { ViewAllCollection } from '@zonofi/seller-components';
import {
  dayBookOperations,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { connect } from 'react-redux';

const DaybookViewAllCollection = (props) => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <ViewAllCollection {...props} />
    </LinearGradient>
  );
};

const mapDispatchToProps = {
  collectionByTeamMemberData: dayBookOperations.getCollectionByTeamMembers,
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  //@ts-ignore
  const workspace = workspacesOperations.getWorkspaceById(user?.workspaceId);
  return {
    workspace: workspace,
  };
};

export default connect(
  mapStateToProps,
  mapDispatchToProps
)(DaybookViewAllCollection);
