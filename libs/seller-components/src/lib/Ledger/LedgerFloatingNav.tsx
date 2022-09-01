import React, {useState} from 'react';
import {Text} from 'react-native';
import {useLinkTo} from '@react-navigation/native';
import {useTheme} from 'react-native-paper';
import {FloatingAction} from 'react-native-floating-action';
import {Foundation} from '@expo/vector-icons';
import {AnalyticsService} from '../../Analytics';
import {envConfig} from '../../Config/envConfig';
import {isWeb} from '../../Common/Utils/config';

const APP_ENV = envConfig.getConfigValue('ENV');
const LedgerFloatingNav = (props) => {
  const [floatingIcon, setFloatingIcon] = useState(false);
  const theme: any = useTheme();
  const linkTo = useLinkTo();
  const {colors, fonts} = theme;

  const actions = [
    {
      icon: <Foundation name="page" size={22} color="#fff" />,
      name: 'ledger',
      text: 'Ledger',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [{color: colors.white}, fonts.semiBold],
      textBackground: '#252630',
    },
    {
      icon: <Foundation name="page" size={22} color="#fff" />,
      name: 'chequeBookReport',
      position: 2,
      text: 'Cheque Book Report',
      textStyle: [{color: colors.white}, fonts.semiBold],
      textBackground: '#252630',
      color: '#9295a5',
      buttonSize: 40,
    },
    // {
    //   icon: <Foundation name='page' size={22} color="#fff" />,
    //   name: 'transactionReport',
    //   position: 3,
    //   text: 'Transaction Report',
    //   textStyle: [{color: colors.white}, fonts.semiBold],
    //   textBackground: '#252630',
    //   color: '#9295a5',
    //   buttonSize: 40,
    // },
  ];

  const onPressItem = (type) => {
    setFloatingIcon(!floatingIcon);
    switch (type) {
      case 'ledger':
        if (!props?.isLedger) {
          props.navigation.goBack();
        } else {
          linkTo('/admin/ledger');
        }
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
        AnalyticsService.logEvent({
          category: 'Cheque',
          action: 'cheque_report_clicked',
        });
        break;
      // case 'transactionReport':
      //   break;
      default:
        console.log('default item press');
    }
  };

  return (
    // (!isWeb() || APP_ENV !== 'production') &&
    <FloatingAction
      color={floatingIcon ? '#4a4c58' : '#e85b49'}
      iconWidth={floatingIcon ? 22 : 20}
      overlayColor="rgba(37,38,48, 1)"
      onPressBackdrop={() => setFloatingIcon(false)}
      onPressMain={() => {
        setFloatingIcon(!floatingIcon);
      }}
      iconHeight={floatingIcon ? 22 : 20}
      actions={actions}
      position="right"
      onPressItem={onPressItem}
    />
  );
};

export default LedgerFloatingNav;
