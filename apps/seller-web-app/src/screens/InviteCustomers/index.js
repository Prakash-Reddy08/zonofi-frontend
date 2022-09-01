import React from 'react';
import {Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Invitecustomers from '../../../Features/InviteCustomers';

const CustomerListLayout = (props) => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{y: 0.0, x: 0.0}}
      end={{y: 1.0, x: 0.0}}
      style={{
        flex: 1,
      }}>
      <Invitecustomers
        {...props}
        containerStyle={{width: 560, alignSelf: 'center'}}
      />
    </LinearGradient>
  );
};

export default CustomerListLayout;
