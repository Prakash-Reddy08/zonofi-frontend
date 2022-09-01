import React from 'react';
import { Pressable, View } from 'react-native';
import HelpInformation from '../../Assets/helpInformation.svg';
import { STRINGS } from './strings';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text } from 'react-native-paper';
import { Colors } from './colors';
import { RFPercentage } from 'react-native-responsive-fontsize';
import backArrow from '../../Assets/backArrow.svg';
import { useNavigation } from '@react-navigation/native';
import Info from 'Common/Components/Icons/information';

const CustomerHelpSectionHeader: React.FC<{}> = ({}) => {
  const navigation = useNavigation();

  return (
    <View style={styles.mainView}>
      <View style={styles.leftView}>
        <View style={styles.helpIcon}>
          <Info height="40" width="26" />
        </View>
        <Text style={styles.headerLeftText}>{STRINGS.HELP_INFORMATION}</Text>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  helpIcon: {
    padding: 10,
  },
  mainView: {
    flexDirection: 'row',
    backgroundColor: Colors.zonoPrimaryDark,
    justifyContent: 'space-between',
    alignItems: 'center',
    height: '8.75%',
    width: '100%',
  },
  leftView: {
    flexDirection: 'row',
    padding: 20,
    alignItems: 'center',
    width: '50%',
  },
  headerLeftText: {
    fontFamily: 'Fira Sans',
    fontSize: RFPercentage(2),
    color: Colors.zonoWhite,
    marginRight: 10,
  },
});

export default CustomerHelpSectionHeader;
