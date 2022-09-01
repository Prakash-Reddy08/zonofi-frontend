import React from 'react';
import {View} from 'react-native';
import FirmDetails from '../../../Features/FirmDetails';

export default (props) => {
  return (
    <View style={{flex:1}}>
      <FirmDetails {...props} />
    </View>
  );
};
