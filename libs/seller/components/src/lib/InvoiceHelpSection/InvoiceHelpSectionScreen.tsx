import React from 'react';
import { View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import InvoiceHelpSectionContent from './InvoiceHelpSectionContent';
import InvoiceHelpSectionHeader from './InvoiceHelpSectionHeader';

interface InvoiceHelpScreenProps {}

const InvoiceHelpScreen: React.FC<InvoiceHelpScreenProps> = ({}) => {
  return (
    <LinearGradient
      colors={['#21222b', '#000000']}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={styles.flexOne}
    >
      <View style={styles.screenView}>
        <InvoiceHelpSectionHeader />
        <InvoiceHelpSectionContent />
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

export default InvoiceHelpScreen;
