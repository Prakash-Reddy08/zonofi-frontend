import React from 'react';
import {Text, View} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Imports from '../../../Features/Imports';

const ImportLayout = (props) => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{y: 0.0, x: 0.0}}
      end={{y: 1.0, x: 0.0}}
      style={{
        flex: 1,
      }}>
      <Imports {...props} />
    </LinearGradient>
  );
};

export default ImportLayout;
