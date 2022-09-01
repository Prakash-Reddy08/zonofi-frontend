// import Daybook from 'Features/Dashboard/Daybook/index';
import Daybook from 'Features/DayBook/index'
import React from 'react';
import LinearGradient from 'react-native-linear-gradient';

const DaybookLayout = (props) => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
      }}>
      <Daybook {...props} />
    </LinearGradient>
  );
};

export default DaybookLayout;
