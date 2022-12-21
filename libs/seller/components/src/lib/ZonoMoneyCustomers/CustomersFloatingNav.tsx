import React, { useState } from 'react';
import { useTheme } from 'react-native-paper';
//todo
import { FloatingAction } from 'react-native-floating-action';
import { AnalyticsService } from '@zonofi/seller-helpers';
import { UploadInvoiceHistory, UploadInvoice, Info } from '../Icons';

const CustomersFloatingNav = (props) => {
  const {
    navigateToImports,
    onAddCustomerClick,
    handleCustomerUpload,
    downloadFile,
    navigateToCustomerHelpSection,
    setIsManageReminders,
  } = props;
  const [floatingIcon, setFloatingIcon] = useState(false);
  const theme: any = useTheme();
  const { colors, fonts } = theme;

  const actions = [
    {
      icon: <UploadInvoiceHistory />,
      name: 'manageReminders',
      text: 'Manage Reminders',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#252630',
    },
    {
      icon: <UploadInvoiceHistory />,
      name: 'addCustomer',
      text: 'Add customer',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#252630',
    },
    {
      icon: <UploadInvoice />,
      name: 'uploadCustomer',
      text: 'Upload Customer',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#252630',
    },
    {
      icon: <UploadInvoiceHistory />,
      name: 'uploadHistory',
      text: 'Upload History',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#252630',
    },
    {
      icon: <UploadInvoice />,
      name: 'downloadSampleUploadFile',
      text: 'Download Sample Customer File',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: '#252630',
    },
    {
      icon: <Info />,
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
      case 'manageReminders':
        AnalyticsService.logEvent({
          category: 'Customer',
          action: 'manage_reminders_tab_clicked',
        });
        setIsManageReminders(true);
        break;
      case 'addCustomer':
        AnalyticsService.logEvent({
          category: 'Customer',
          action: 'add_customer_tab_clicked',
        });
        onAddCustomerClick();
        break;
      case 'uploadCustomer':
        AnalyticsService.logEvent({
          category: 'Customer',
          action: 'upload_customer_tab_clicked',
        });
        handleCustomerUpload();
        break;
      case 'uploadHistory':
        AnalyticsService.logEvent({
          category: 'Customer',
          action: 'upload_hisory_tab_clicked',
        });
        navigateToImports();
        break;
      case 'downloadSampleUploadFile':
        AnalyticsService.logEvent({
          category: 'Invoice',
          action: 'help_information_tab_clicked',
        });
        downloadFile();
        break;
      case 'helpInformation':
        console.log('Help Information');
        AnalyticsService.logEvent({
          category: 'Customer',
          action: 'customer_help_tab_clicked',
        });
        navigateToCustomerHelpSection();
        break;
      default:
        console.log('default item press');
    }
  };

  return (
    <FloatingAction
      color={floatingIcon ? '#4a4c58' : '#e85b49'}
      iconWidth={floatingIcon ? 22 : 20}
      overlayColor="rgba(37,38,48, 1)"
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

export default CustomersFloatingNav;
