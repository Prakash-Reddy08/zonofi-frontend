import {
  PoSummary,
  getPrincipalWorkspaceDetails,
  useCheckoutOrdersMutation,
  useAppSelector,
  getSelectedCustomerDetails,
} from '@zonofi/seller-rtk-store';
import { Button, Strings, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useState, useEffect } from 'react';
import ConfirmationModal from '../confirmation-modal/confirmation-modal';
import CheckoutSuccessModal from '../checkout-success-modal/checkout-success-modal';

/* eslint-disable-next-line */
export interface CheckoutButtonProps {
  summary?: PoSummary;
  selectedIds: string[];
}

export const CheckoutButton: React.FC<CheckoutButtonProps> = ({
  summary,
  selectedIds,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [post, response] = useCheckoutOrdersMutation();

  const checkout = () => {
    if (selectedPrincipal) {
      const { sellerId, isCfa, inviteId } = selectedPrincipal;
      const customerId = isCfa ? selectedCustomer?.id : inviteId;
      if (!_.isEmpty(selectedIds)) {
        post({
          sellerWorkspaceId: sellerId,
          customerId,
          poFileIds: selectedIds
        });
      }
    }
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      setOpenConfirmationModal(false);
      setOpenSuccessModal(true);
    }
  }, [response]);

  return (
    <>
      <Button
        onPress={() => _.isUndefined(summary) && _.isEmpty(selectedIds) ? setOpenConfirmationModal(true) : ''}
        disabled={_.isUndefined(summary) && _.isEmpty(selectedIds)}
        variant={_.isUndefined(summary) && _.isEmpty(selectedIds) ? 'plain' : 'gradient'}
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
      <ConfirmationModal
        open={openConfirmationModal}
        onClose={() => setOpenConfirmationModal(false)}
        onCheckout={checkout}
        isLoading={response.isLoading}
      />
      <CheckoutSuccessModal
        open={openSuccessModal}
        onClose={() => setOpenSuccessModal(false)}
      />
    </>
  );
};

export default CheckoutButton;
