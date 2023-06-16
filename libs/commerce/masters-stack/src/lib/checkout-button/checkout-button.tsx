import {
  PoSummary,
  getPrincipalWorkspaceDetails,
  useCheckoutOrdersMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Button, Strings, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';

/* eslint-disable-next-line */
export interface CheckoutButtonProps {
  summary?: PoSummary;
}

export const CheckoutButton: React.FC<CheckoutButtonProps> = ({ summary }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [post] = useCheckoutOrdersMutation();

  const checkout = () => {
    post({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      customerId: selectedPrincipal?.inviteId,
    });
  };

  return (
    <Button
      onPress={checkout}
      disabled={_.isUndefined(summary)}
      variant={_.isUndefined(summary) ? 'plain' : 'gradient'}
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
          color: _.isUndefined(summary)
            ? theme.disabledButton.text
            : colors.white.color,
        },
      ]}
    />
  );
};

export default CheckoutButton;
