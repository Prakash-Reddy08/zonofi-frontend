import React, { useState } from 'react';
import { FloatingAction } from 'react-native-floating-action';
import { SVGS } from '@zonofi/commerce-design-system';
import { colors, fontConfig } from '@zonofi/shared';
import { StyleSheet } from 'react-native';

interface OrderFloatingNavProps {
  navigateToProducts: () => void;
}

export const OrdersFloatingNav: React.FC<OrderFloatingNavProps> = ({
  navigateToProducts,
}) => {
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
      textStyle: styles.text,
      textBackground: colors.charlestonGreen.color,
    },
  ];

  return (
    <FloatingAction
      color={floatingIcon ? colors.quartz.color : colors.venetianRed.color}
      iconWidth={floatingIcon ? 22 : 20}
      overlayColor={colors.charlestonGreen.color}
      onPressBackdrop={() => setFloatingIcon(false)}
      onPressMain={navigateToProducts}
      iconHeight={floatingIcon ? 22 : 20}
      position="right"
      onPressItem={() => {}}
      actions={actions}
    />
  );
};

const styles = StyleSheet.create({
  text: {
    color: colors.white.color,
    fontSize: 16,
    ...fontConfig.default.bold,
  },
});

export default OrdersFloatingNav;
