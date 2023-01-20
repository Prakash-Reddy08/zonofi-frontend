import React from 'react';
import { connect } from 'react-redux';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import EStyleSheet from 'react-native-extended-stylesheet';
import { userOperations } from '@zonofi/seller-store';
import SalesHeader from '../SalesHeader/SalesHeader';

const CustomerContainer = (props) => {
  return (
    <LinearGradient
      colors={['#21222B', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        width: '100%',
        height: '100%',
      }}
    >
      <View style={styles.header}>
        <SalesHeader />
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  header: {
    flexDirection: 'row',
    zIndex: 9999,
    width: '100%',
    backgroundColor: '#2D2F39',
  },
});

const mapStateToProps = (state) => {
  const user = userOperations.getUser();
  const workspaceData = user.workspaceId;
  return {
    workspaceId: workspaceData,
    userData: user,
  };
};
export default connect(mapStateToProps, {})(CustomerContainer);
