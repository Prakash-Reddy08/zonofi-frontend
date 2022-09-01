import React, { useState } from 'react';
import { useTheme } from 'react-native-paper';
import { FloatingAction } from 'react-native-floating-action';
import { AnalyticsService } from 'Analytics/index.js';
import UploadInvoiceHistory from '../../../Assets/uploadInvoiceHistory.svg';
import UploadInvoice from '../../../Assets/uploadInvoice.svg';
import HelpInformation from '../../../Assets/helpInformation.svg';
import { envConfig } from 'Config/envConfig';
import { DocumentDownloader } from 'Common/Utils';

const UploadPaymentsFloatingNav = (props) => {
  const { navigateToImports, handlePaymentUpload, handleRecordPayment } = props;
  const [floatingIcon, setFloatingIcon] = useState(false);
  const theme: any = useTheme();
  const { colors, fonts } = theme;

  const actions = [
    {
      icon: <img src={UploadInvoice} />,
      name: 'sampleImportFile',
      text: 'Sample Import File',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#252630',
    },
    {
      icon: <img src={UploadInvoice} />,
      name: 'uploadPayment',
      text: 'Upload Payment',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#252630',
    },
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
      icon: <img src={UploadInvoiceHistory} />,
      name: 'recordPayment',
      text: 'Record Payment',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#252630',
    },
    // {
    //   icon: <img src={HelpInformation} />,
    //   name: 'helpInformation',
    //   text: 'Help Information',
    //   position: 1,
    //   color: '#9295a5',
    //   buttonSize: 40,
    //   textStyle: [{ color: colors.white }, fonts.semiBold],
    //   textBackground: '#252630',
    // },
  ];

  const onPressItem = (type) => {
    setFloatingIcon(!floatingIcon);
    switch (type) {
      case 'sampleImportFile':
        console.log('Upload Invoice');
        AnalyticsService.logEvent({
          category: 'Payment',
          action: 'sample_import_file_tab_clicked',
        });
        const publicLink = envConfig.getConfigValue('S3_BUCKET_PUBLIC');
        DocumentDownloader.downloadFile(
          `${publicLink}${'assets/templates/SamplePaymentUploadFile.csv'}`,
          'SamplePaymentUploadFile.csv',
        );
        break;
      case 'uploadHistory':
        console.log('Upload History');
        AnalyticsService.logEvent({
          category: 'Invoice',
          action: 'upload_history_tab_clicked',
        });
        navigateToImports();
        break;
      case 'recordPayment':
        console.log('Upload Invoice');
        AnalyticsService.logEvent({
          category: 'Payment',
          action: 'record_payment_tab_clicked',
        });
        handleRecordPayment();
        break;
      case 'uploadPayment':
        console.log('Upload Invoice');
        AnalyticsService.logEvent({
          category: 'Payment',
          action: 'upload_payment_tab_clicked',
        });
        handlePaymentUpload();
        break;
      case 'helpInformation':
        console.log('Help Information');
        AnalyticsService.logEvent({
          category: 'Payment',
          action: 'help_information_tab_clicked',
        });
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

export default UploadPaymentsFloatingNav;
