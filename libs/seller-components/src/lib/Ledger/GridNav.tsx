import React from 'react';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
//todo
import Popup from 'reactjs-popup';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import { GridIcon } from '../Icons';
import { useLinkTo } from '@react-navigation/native';
//todo
import { Foundation } from '@expo/vector-icons';
import { isWeb, envConfig, AnalyticsService } from '@zonofi/seller-helpers';

const APP_ENV = envConfig.getConfigValue('ENV');
const GridNav = (props) => {
  const theme = useTheme();
  const linkTo = useLinkTo();
  const { colors, fonts } = theme;

  const actions = [
    {
      icon: <Icon type="foundation" name="page" size={22} color="#fff" />,
      name: 'ledger',
      text: 'Ledger',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [{ color: '#ffffff', fontSize: 14 }],
      textBackground: '#252630',
    },
    {
      icon: <Icon type="foundation" name="page" size={22} color="#fff" />,
      name: 'chequeBookReport',
      position: 2,
      text: 'Cheque Book Report',
      textStyle: [{ color: '#ffffff', fontSize: 14 }],
      textBackground: '#252630',
      color: '#9295a5',
      buttonSize: 40,
    },
  ];

  const onPressItem = (type) => {
    switch (type) {
      case 'ledger':
        linkTo('/admin/ledger');
        AnalyticsService.logEvent({
          category: 'Ledger',
          action: 'ledger_tab_clicked',
        });
        break;
      case 'chequeBookReport':
        linkTo('/admin/chequebook/chequebookpartylist');
        AnalyticsService.logEvent({
          category: 'Cheque',
          action: 'cheque_tab_clicked',
        });
        break;
      // case 'transactionReport':
      //   break;
      default:
        console.log('default item press');
    }
  };
  console.log('ENVIRONMENT', APP_ENV);
  return (
    // (!isWeb() || APP_ENV !== 'production') &&
    <TouchableOpacity style={{ marginRight: 10 }}>
      <Popup
        trigger={
          <View>
            <GridIcon />
          </View>
        }
        position={['bottom right']}
        on={['click']}
        closeOnDocumentClick
      >
        <View style={styles.popOver}>
          <ScrollView
            style={{
              backgroundColor: '#34353e',
              marginTop: '8px',
            }}
          >
            {actions?.map((item, index) => {
              return (
                <TouchableOpacity
                  style={styles.item}
                  key={index}
                  onPress={() => {
                    onPressItem(item.name);
                  }}
                >
                  <Text
                    style={[fonts.regular, { color: '#ffffff', fontSize: 14 }]}
                  >
                    {item.text}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>
      </Popup>
    </TouchableOpacity>
  );
};

const styles = EStyleSheet.create({
  popOverView: {
    backgroundColor: '#34353e',
    // marginRight: 40,
    paddingLeft: 15,
    paddingVertical: 10,
    borderRadius: 4,
    width: 158,
  },
  popOverTitle: {
    color: '#9295a5',
    letterSpacing: 1,
    marginBottom: 5,
  },
  editIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: 18,
    color: '#e85b49',
  },
  popOverText: {
    fontSize: 14,
    color: '#ffffff',
    fontWeight: 'bold',
    marginTop: 15,
  },
  item: {
    borderRadius: '20rem',
    paddingVertical: '6rem',
    paddingHorizontal: '6rem',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  circleStyle: {
    width: '22rem',
    height: '22rem',
    borderWidth: 1,
    borderRadius: '11rem',
    marginLeft: '8rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  popOver: {
    backgroundColor: '#34353e',
    paddingLeft: 15,
    paddingRight: 15,
    paddingBottom: 15,
    borderRadius: 4,
    height: '81rem',
    width: '175rem',
  },
  iconStyle: {
    paddingHorizontal: '10rem',
    fontSize: '14px',
  },
});

export default GridNav;
