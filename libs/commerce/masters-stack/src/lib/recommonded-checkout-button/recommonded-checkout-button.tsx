import React, { useContext, useState } from 'react';
import { Button, Strings, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import CheckoutSuccessModal from '../checkout-success-modal/checkout-success-modal';
interface Props {
  selectedIds: string[];
}

export const RecommondedCheckoutButton = ({ selectedIds }: Props) => {
  const { theme } = useContext(ThemeContext);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);

  return (
    <>
      <Button
        onPress={() => setOpenSuccessModal(true)}
        disabled={_.isEmpty(selectedIds)}
        variant={_.isEmpty(selectedIds) ? 'plain' : 'gradient'}
        text={Strings.CHECKOUT}
        gradientColors={Object.values(theme.gradientFilter)}
        plainColor={theme.disabledButton.background}
        outerStyle={{ marginVertical: 8 }}
        style={{
          paddingVertical: 16,
          paddingHorizontal: 40,
          borderRadius: 6,
        }}
        textStyle={[
          {
            fontSize: 16,
            textAlign: 'center',
          },
          {
            ...theme.fontConfig.bold,
            color: _.isEmpty(selectedIds)
              ? theme.disabledButton.text
              : colors.white.color,
          },
        ]}
      />
      <CheckoutSuccessModal
        open={openSuccessModal}
        orderCounts={selectedIds.length}
        onClose={() => {
          setOpenSuccessModal(false);
        }}
        isRecommended={true}
      />
    </>
  );
};

export default RecommondedCheckoutButton;
