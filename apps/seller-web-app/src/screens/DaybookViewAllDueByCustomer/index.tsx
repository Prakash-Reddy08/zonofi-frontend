import { ViewAllCustomer } from '@zonofi/seller-components';
import {
  dayBookOperations,
  userOperations,
  workspacesOperations,
} from '@zonofi/seller-store';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { connect } from 'react-redux';

const DaybookViewAllDueByCustomer = (props) => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}
    >
      <ViewAllCustomer {...props} />
    </LinearGradient>
  );
};

const mapDispatchToProps = {
  dueByCustomerReport: dayBookOperations.getDueByCustomerReport,
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  //@ts-ignore
  const workspace = workspacesOperations.getWorkspaceById(user?.workspaceId);

  return {
    workspaceId: workspace?.id,
  };
};
export default connect(
  mapStateToProps,
  mapDispatchToProps
)(DaybookViewAllDueByCustomer);
