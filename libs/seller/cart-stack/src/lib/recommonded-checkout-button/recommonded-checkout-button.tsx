import React, { useContext, useState, useEffect } from 'react';
import { Button, ThemeContext, colors } from '@zonofi/shared';
import _ from 'lodash';
import {
  ErrorVariants,
  RecommendedProducts,
  dispatch,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  openCartModal,
  showToast,
  useAppSelector,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { Text } from 'react-native';
import { SuccessModal } from '@zonofi/seller-design-system';
interface Props {
  selectedProducts: RecommendedProducts[];
  resetDataHandler?: () => void;
}

export const RecommondedCheckoutButton = ({
  selectedProducts,
  resetDataHandler,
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
        lines: selectedProducts.map((product) => ({
          productVariantId: product.productVariantId,
          quantity: product.recommendedQty,
        })),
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
          message: `${
            (cartResponse?.error as any)?.data?.message ??
            'Something went wrong. Please! try again'
          }`,
          responseStatus: 'WARNING',
          type: ErrorVariants.WARNING,
        })
      );
    }
  }, [cartResponse]);

  const successMessage = (
    <Text
      style={{
        fontSize: 16,
        ...theme.fontConfig.regular,
        color: theme.text.primary,
        width: '70%',
        textAlign: 'center',
      }}
    >
      <strong>Recommended </strong> with {selectedProducts.length}{' '}
      {selectedProducts.length > 1 ? `SKU's` : 'SKU'} has been added to Cart
      successfully.
    </Text>
  );

  return (
    <>
      <Button
        onPress={() => {
          postAddToCartItems();
        }}
        disabled={_.isEmpty(selectedProducts) || cartResponse.isLoading}
        variant={
          _.isEmpty(selectedProducts) || cartResponse.isLoading
            ? 'plain'
            : 'gradient'
        }
        text={'Add to Cart'}
        gradientColors={Object.values(theme.gradientFilter)}
        plainColor={theme.disabledButton.background}
        outerStyle={{ marginVertical: 8 }}
        style={{
          paddingVertical: 16,
          paddingHorizontal: 40,
          borderRadius: 6,
          width: 170,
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
      <SuccessModal
        open={openSuccessModal}
        onClose={() => {
          setOpenSuccessModal(false);
        }}
        successMessage={successMessage}
        buttonText={'Go to Cart'}
        onButtonPress={() => {
          setOpenSuccessModal(false);
          resetDataHandler && resetDataHandler();
          dispatch(openCartModal());
        }}
      />
    </>
  );
};

export default RecommondedCheckoutButton;
