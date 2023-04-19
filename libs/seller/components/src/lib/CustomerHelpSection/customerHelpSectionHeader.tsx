import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { STRINGS } from './strings';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Text } from 'react-native-paper';
import { Colors } from './colors';
import { RFPercentage } from 'react-native-responsive-fontsize';
import { useNavigation } from '@react-navigation/native';
import { Info } from '../Icons';
import Icon from 'react-native-easy-icon';

const CustomerHelpSectionHeader: React.FC<{}> = ({}) => {
  const navigation = useNavigation();

  const goBack = () => {
    //@ts-ignore
    navigation.navigate('payments')
  };

  return (
    <View style={styles.mainView}>
      <TouchableOpacity onPress={goBack}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={Colors.zonoWhite}
          size={32}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            marginLeft: 8,
          }}
        />
      </TouchableOpacity>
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
    alignItems: 'center',
    height: '8.75%',
    width: '100%',
  },
  leftView: {
    flexDirection: 'row',
    padding: 10,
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
