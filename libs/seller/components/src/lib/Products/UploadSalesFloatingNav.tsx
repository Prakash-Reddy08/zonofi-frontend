import React, { useState } from 'react';
import { useTheme } from 'react-native-paper';
import { FloatingAction } from 'react-native-floating-action';
import {
  AnalyticsService,
  envConfig,
  DocumentDownloader,
} from '@zonofi/seller-helpers';
import { SVGS } from '../Assets';

const UploadSalesFloatingNav = (props) => {
  const { handleProductsUpload } = props;
  const [floatingIcon, setFloatingIcon] = useState(false);
  const theme: any = useTheme();
  const { colors, fonts } = theme;

  const actions = [
    // {
    //   icon: <img src={SVGS.UploadInvoiceHistory} />,
    //   name: 'sampleUploadRecord',
    //   text: 'Sample Upload Record',
    //   position: 1,
    //   color: '#9295a5',
    //   buttonSize: 40,
    //   textStyle: [{ color: colors.white }, fonts.semiBold],
    //   textBackground: '#252630',
    // },
    {
      icon: <img src={SVGS.UploadInvoice} />,
      name: 'uploadProducts',
      text: 'Upload Products',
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
      case 'sampleUploadRecord':
        AnalyticsService.logEvent({
          category: 'Payment',
          action: 'sample_import_file_tab_clicked',
        });
        const publicLink = envConfig.getConfigValue('S3_BUCKET_PUBLIC');
        DocumentDownloader.downloadFile(
          `${publicLink}${'assets/templates/SamplePaymentUploadFile.csv'}`,
          'SamplePaymentUploadFile.csv'
        );
        break;
      case 'uploadProducts':
        AnalyticsService.logEvent({
          category: 'Invoice',
          action: 'upload_history_tab_clicked',
        });
        handleProductsUpload();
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

export default UploadSalesFloatingNav;
