import React, { useContext, useState, useEffect } from 'react';
import {
  Button,
  ErrorVariants,
  Strings,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import _ from 'lodash';
import SuccessModal from '../success-modal/success-modal';
import {
  dispatch,
  getNavigateFunctions,
  getPrincipalWorkspaceDetails,
  getSelectedCustomerDetails,
  showToast,
  useAppSelector,
  useUpdateActiveOrderItemMutation,
} from '@zonofi/seller-rtk-store';
import { Text } from 'react-native';
interface Props {
  selectedProducts: { productVariantId: number; quantity: number }[];
}

export const RecommondedCheckoutButton = ({ selectedProducts }: Props) => {
  const { theme } = useContext(ThemeContext);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const [postCart, cartResponse] = useUpdateActiveOrderItemMutation();
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const navigateFunctions = useAppSelector(getNavigateFunctions);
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
      {selectedProducts.length > 1 ? `SKU's` : 'SKU'} has been created and
      submitted successfully.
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
        buttonText={'Go to Orders'}
        onButtonPress={() => {
          setOpenSuccessModal(false);
          navigateFunctions.navigateToOrders();
        }}
      />
    </>
  );
};

export default RecommondedCheckoutButton;
