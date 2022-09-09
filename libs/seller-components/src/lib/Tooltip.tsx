import React from 'react';
import { View } from 'react-native';
//Todo
import Popup from 'reactjs-popup';
import Menu from './Menu';
import { userOperations } from '@zonofi/seller-store';
import { connect } from 'react-redux';
import ArrowUpIcon from './Icons/ArrowUpIcon';

const Tooltip = (props) => {
  const { role, userfirstName, mobile } = props;
  return (
    <View>
      <Popup
        trigger={
          <View>
            <ArrowUpIcon />
          </View>
        }
        position={'top left'}
        on={['hover', 'focus']}
        closeOnDocumentClick
      >
        <Menu
          id={props.id}
          userRole={role}
          userfirstName={userfirstName}
          mobile={mobile}
        />
      </Popup>
    </View>
  );
};

const mapStateToProps = () => {
  const user = userOperations.getUser();
  return {
    id: user.workspaceId,
    role: user.role,
    userfirstName: user.firstName,
    mobile: user.mobile,
  };
};

export default connect(mapStateToProps)(Tooltip);
