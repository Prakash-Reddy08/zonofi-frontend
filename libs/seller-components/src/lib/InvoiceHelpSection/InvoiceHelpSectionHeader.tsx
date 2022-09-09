import React from 'react';
import { Pressable, View } from 'react-native';
import HelpInformation from '../../Assets/helpInformation.svg';
import { STRINGS } from './strings';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text } from 'react-native-paper';
import { Colors } from './colors';
//Todo
import { RFPercentage } from 'react-native-responsive-fontsize';
import backArrow from '../../Assets/backArrow.svg';
import { useNavigation } from '@react-navigation/native';

const InvoiceHelpSectionHeader: React.FC<{}> = ({}) => {
  const navigation = useNavigation();

  const goBack = () => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    navigation.goBack();
  };

  return (
    <View style={styles.mainView}>
      <View style={styles.leftView}>
        <Pressable onPress={goBack} style={{ marginRight: '2%' }}>
          <img src={backArrow} />
        </Pressable>
        <Text style={styles.headerLeftText}>{STRINGS.HELP_INFORMATION}</Text>
        <img src={HelpInformation} />
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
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
    fontSize: RFPercentage(1.55),
    color: Colors.zonoWhite,
    marginRight: 10,
  },
});

export default InvoiceHelpSectionHeader;
