import React from 'react';
import {Text, View} from 'react-native';
import CustomersList from '../../../Features/CustomersList';

const CustomerListLayout = (props) => {
  return (
    <View style={{flex:1}}>
      <CustomersList {...props} />
    </View>
  );
};

export default CustomerListLayout;
