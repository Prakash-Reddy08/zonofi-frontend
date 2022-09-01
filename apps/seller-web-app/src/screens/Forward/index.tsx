import React from 'react';
import {Text, View} from 'react-native';
import ForwardContainer from '../../../Features/Forward';

const ForwardLayout = (props) => {
  console.log('props in forward layout', props);
  return (
    <View style={{flex: 1, width: '100%', paddingHorizontal: 25}}>
      <ForwardContainer {...props} />
    </View>
  );
};

export default ForwardLayout;
