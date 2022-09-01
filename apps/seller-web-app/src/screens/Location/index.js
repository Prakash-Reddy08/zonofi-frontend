import React from 'react';
import {Text, View} from 'react-native';
import Location from '../../../Features/Location';

const index = (props) => {
  return (
    <View style={{flex: 1}}>
      <Location {...props} />
    </View>
  );
};

export default index;
