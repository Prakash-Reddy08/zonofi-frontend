import React from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { SettlementContainer } from '@zonofi/seller-components';

const SettlementHomeLayout = props => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{y: 0.0, x: 0.0}}
      end={{y: 1.0, x: 0.0}}
      style={{
        flex: 1,
      }}>
      <SettlementContainer {...props} />
    </LinearGradient>
  );
};

export default SettlementHomeLayout;
