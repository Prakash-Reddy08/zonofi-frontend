import React, { useState } from 'react';
import { FloatingAction } from 'react-native-floating-action';
import { OSVGS } from '../svg';

export const OrdersFloatingNav = (props) => {
  const { navigateToProducts } = props;
  const [floatingIcon, setFloatingIcon] = useState(false);

  const actions = [
    {
      icon: (
        <img
          style={{ width: '24px', height: '24px', color: '#FFFFFF' }}
          src={OSVGS.cartIcon}
        />
      ),
      name: 'addProducts',
      text: 'Add Products',
      position: 1,
      color: '#9295a5',
      buttonSize: 40,
      textStyle: [
        {
          color: '#FFFFFF',
          fontSize: 16,
          fontFamily: 'Fira Sans',
          fontWeight: 'bold',
        },
      ],
      textBackground: '#252630',
    },
  ];

  const onPressItem = (type) => {
    setFloatingIcon(!floatingIcon);
    switch (type) {
      case 'addProducts':
        navigateToProducts();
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

export default OrdersFloatingNav;
