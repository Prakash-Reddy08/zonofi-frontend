import React, { useState } from 'react';
import { FloatingAction } from 'react-native-floating-action';
import { SVGS } from '@zonofi/commerce-design-system';
import { colors, fontConfig } from '@zonofi/shared';

export const OrdersFloatingNav = (props) => {
  const { navigateToProducts } = props;
  const [floatingIcon, setFloatingIcon] = useState(false);

  const actions = [
    {
      icon: (
        <img
          style={{ width: '24px', height: '24px', color: colors.white.color }}
          src={SVGS.cartIcon}
        />
      ),
      name: 'addProducts',
      text: 'Add Products',
      position: 1,
      color: colors.manatee.color,
      buttonSize: 40,
      textStyle: [
        {
          color: colors.white.color,
          fontSize: 16,
          ...fontConfig.default.bold,
        },
      ],
      textBackground: colors.charlestonGreen.color,
    },
  ];

  return (
    <FloatingAction
      color={floatingIcon ? colors.quartz.color : colors.venetianRed.color}
      iconWidth={floatingIcon ? 22 : 20}
      overlayColor="rgba(37,38,48, 1)"
      onPressBackdrop={() => setFloatingIcon(false)}
      onPressMain={() => {
        navigateToProducts();
      }}
      iconHeight={floatingIcon ? 22 : 20}
      position="right"
      onPressItem={() => {}}
      actions={actions}
    />
  );
};

export default OrdersFloatingNav;
