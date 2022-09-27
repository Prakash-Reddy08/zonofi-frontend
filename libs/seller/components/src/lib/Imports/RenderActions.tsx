import React, { useState } from 'react';
import { FloatingAction } from 'react-native-floating-action';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';

const RenderActions = (props) => {
  const { handleUpload } = props;
  const [floatingIcon, setFloatingIcon] = useState(false);
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;
  const actions = [
    {
      icon: (
        <Icon type="font-awesome5" name="file-alt" size={18} color="#fff" />
      ),
      name: 'Orders',
      text: 'Orders',
      position: 6,
      color: '#9295a5',
      buttonSize: 40,
      //@ts-ignore
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: 'transparent',
    },
    {
      icon: (
        <Icon type="font-awesome5" name="file-alt" size={18} color="#fff" />
      ),
      name: 'Claims',
      position: 5,
      text: 'Claims',
      //@ts-ignore
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: 'transparent',
      color: '#9295a5',
      buttonSize: 40,
    },
    {
      icon: (
        <Icon type="font-awesome5" name="file-alt" size={18} color="#fff" />
      ),
      name: 'Products',
      position: 4,
      text: 'Products',
      //@ts-ignore
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: 'transparent',
      color: '#9295a5',
      buttonSize: 40,
    },
    {
      icon: (
        <Icon type="font-awesome5" name="file-alt" size={18} color="#fff" />
      ),
      name: 'Cheque',
      position: 3,
      text: 'Cheque',
      //@ts-ignore
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: 'transparent',
      color: '#9295a5',
      buttonSize: 40,
    },
    {
      icon: (
        <Icon type="font-awesome5" name="file-alt" size={18} color="#fff" />
      ),
      name: 'Customer',
      position: 2,
      text: 'Customer',
      //@ts-ignore
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: 'transparent',
      color: '#9295a5',
      buttonSize: 40,
    },
    {
      icon: (
        <Icon type="font-awesome5" name="file-alt" size={18} color="#fff" />
      ),
      name: 'Ledger',
      text: 'Ledger',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      //@ts-ignore
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: 'transparent',
    },
    {
      icon: (
        <Icon type="font-awesome5" name="file-alt" size={18} color="#fff" />
      ),
      name: 'Payments',
      text: 'Payments',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      //@ts-ignore
      textStyle: [{ color: colors.white }, fonts.semiBold],
      textBackground: 'transparent',
    },
  ];

  return (
    <FloatingAction
      color={floatingIcon ? '#585a6e' : '#e85b49'}
      iconWidth={floatingIcon ? 22 : 20}
      overlayColor="rgba(37,38,48, 0.98)"
      onPressBackdrop={() => setFloatingIcon(false)}
      onPressMain={() => {
        setFloatingIcon(!floatingIcon);
      }}
      iconHeight={floatingIcon ? 22 : 20}
      showBackground={true}
      actions={actions}
      position="right"
      onPressItem={(name) => {
        console.log('name', name);
        setFloatingIcon(!floatingIcon);
        // Uploads are happening for Orders, Ledgers, Customers, Products and Cheque

        handleUpload(name);
      }}
    />
  );
};

export default RenderActions;
