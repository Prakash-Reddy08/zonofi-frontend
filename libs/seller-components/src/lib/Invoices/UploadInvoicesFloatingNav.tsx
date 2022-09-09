import React, { useState } from 'react';
import { useTheme } from 'react-native-paper';
//todo
import { FloatingAction } from 'react-native-floating-action';
import { AnalyticsService } from '@zonofi/seller-helpers';
import UploadInvoiceHistory from '../../Assets/uploadInvoiceHistory.svg';
import UploadInvoice from '../../Assets/uploadInvoice.svg';
import HelpInformation from '../../Assets/helpInformation.svg';

const UploadInvoicesFloatingNav = (props) => {
  const {
    navigationToImports,
    handlePaymentInvoiceUpload,
    navigateToInvoiceHelpSection,
  } = props;
  const [floatingIcon, setFloatingIcon] = useState(false);
  const theme: any = useTheme();
  const { colors, fonts } = theme;

  const actions = [
    {
      icon: <img src={UploadInvoiceHistory} />,
      name: 'uploadHistory',
      text: 'Upload History',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#252630',
    },
    {
      icon: <img src={UploadInvoice} />,
      name: 'uploadInvoice',
      text: 'Upload Invoice',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#252630',
    },
    {
      icon: <img src={HelpInformation} />,
      name: 'helpInformation',
      text: 'Help Information',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#252630',
    },
  ];

  const onPressItem = (type) => {
    setFloatingIcon(!floatingIcon);
    switch (type) {
      case 'uploadHistory':
        console.log('Upload History');
        AnalyticsService.logEvent({
          category: 'Invoice',
          action: 'upload_history_tab_clicked',
        });
        navigationToImports();
        break;
      case 'uploadInvoice':
        console.log('Upload Invoice');
        AnalyticsService.logEvent({
          category: 'Invoice',
          action: 'upload_invoice_tab_clicked',
        });
        handlePaymentInvoiceUpload();
        break;
      case 'helpInformation':
        console.log('Help Information');
        AnalyticsService.logEvent({
          category: 'Invoice',
          action: 'upload_invoice_tab_clicked',
        });
        navigateToInvoiceHelpSection();
        break;
      default:
        console.log('default item press');
    }
  };

  return (
    <FloatingAction
      color={floatingIcon ? '#4a4c58' : '#e85b49'}
      iconWidth={floatingIcon ? 22 : 20}
      overlayColor="rgba(37,38,48, 0.7)"
      onPressBackdrop={() => setFloatingIcon(false)}
      onPressMain={() => {
        setFloatingIcon(!floatingIcon);
      }}
      iconHeight={floatingIcon ? 22 : 20}
      position="right"
      onPressItem={onPressItem}
      actions={actions}
    />
  );
};

export default UploadInvoicesFloatingNav;
