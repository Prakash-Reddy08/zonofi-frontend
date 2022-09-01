import LoginOnBehalf from 'Features/LoginOnBehalf';
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';

const LoginOnBehalfLayout = (props) => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{y: 0.0, x: 0.0}}
      end={{y: 1.0, x: 0.0}}
      style={{
        flex: 1,
      }}>
      <LoginOnBehalf {...props} />
    </LinearGradient>
  );
};

export default LoginOnBehalfLayout;
