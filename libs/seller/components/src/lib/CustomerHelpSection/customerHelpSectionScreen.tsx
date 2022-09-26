import React from 'react';
import { View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import CustomerHelpSectionContent from './customerHelpSectionContent';
import CustomerHelpSectionHeader from './customerHelpSectionHeader';

interface CustomerHelpScreenProps {}

const CustomerHelpScreen: React.FC<CustomerHelpScreenProps> = ({}) => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={styles.flexOne}
    >
      <View style={styles.screenView}>
        <CustomerHelpSectionHeader />
        <CustomerHelpSectionContent />
      </View>
    </LinearGradient>
  );
};

const styles = EStyleSheet.create({
  flexOne: {
    flex: 1,
  },
  screenView: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
});

export default CustomerHelpScreen;
