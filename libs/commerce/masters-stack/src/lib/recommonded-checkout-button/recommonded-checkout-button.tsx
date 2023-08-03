import React, { useContext, useState, useEffect } from 'react';
import { Button, ErrorVariants, Strings, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import CheckoutSuccessModal from '../checkout-success-modal/checkout-success-modal';
import {
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  showToast,
  useAppSelector,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
interface Props {
  selectedProducts: { productVariantId: number; quantity: number }[];
}

export const RecommondedCheckoutButton = ({
  selectedProducts,
}: Props) => {
  const { theme } = useContext(ThemeContext);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [postCart, cartResponse] = useUpdateActiveOrderItemMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);

  const postAddToCartItems = () => {
    postCart({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      body: {
        customerId: selectedPrincipal?.inviteId || selectedCustomer?.id,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        lines: selectedProducts,
      },
    });
  };

  useEffect(() => {
    if (cartResponse.isSuccess) {
      setOpenSuccessModal(true);
    } else if (cartResponse.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: `${(cartResponse?.error as any)?.data?.message ?? 'Something went wrong. Please! try again'}`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        }))
    }
  }, [cartResponse]);

  return (
    <>
      <Button
        onPress={() => {
          postAddToCartItems();
        }}
        disabled={_.isEmpty(selectedProducts) || cartResponse.isLoading}
        variant={_.isEmpty(selectedProducts) || cartResponse.isLoading ? 'plain' : 'gradient'}
        text={'Add to Cart'}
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
            color: _.isEmpty(selectedProducts)
              ? theme.disabledButton.text
              : colors.white.color,
          },
        ]}
      />
      <CheckoutSuccessModal
        open={openSuccessModal}
        orderCounts={selectedProducts.length}
        onClose={() => {
          setOpenSuccessModal(false);
        }}
        isRecommended={true}
      />
    </>
  );
};

export default RecommondedCheckoutButton;
