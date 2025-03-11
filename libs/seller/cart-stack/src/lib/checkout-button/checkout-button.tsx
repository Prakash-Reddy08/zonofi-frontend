import { ConfirmationModal, SuccessModal } from '@zonofi/seller-design-system';
import { getConfigValue } from '@zonofi/common';
import {
  getPrincipalWorkspaceDetails,
  useCheckoutOrdersMutation,
  useAppSelector,
  getSelectedCustomerDetails,
  PoFile,
  dispatch,
  closeExtendedCartModal,
  closeCartModal,
  getNavigateFunctions,
  useGetLoggedInUserType,
  OrderImportSourceEnum,
} from '@zonofi/seller-rtk-store';
import { useGetCurrentChannelData } from '@zonofi/chats-common';
import {
  Button,
  Environment,
  Strings,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useState, useEffect, useMemo } from 'react';
import { Text } from 'react-native';

/* eslint-disable-next-line */
export interface CheckoutButtonProps {
  selectedIds: string[];
  postCheckout?: () => void;
  orderType?: OrderImportSourceEnum;
  orderData?: PoFile[];
}

export const CheckoutButton: React.FC<CheckoutButtonProps> = ({
  selectedIds,
  postCheckout,
  orderType,
  orderData,
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const loggedInUserType = useGetLoggedInUserType();
  const isPharmConnect = getConfigValue('ENV') === Environment.PHARM_CONNECT;
  const selectedChannel = useGetCurrentChannelData();
  const orderLinesCount = useMemo(
    () =>
      orderData?.reduce(
        (currentCount, item) => currentCount + (item.skuCount ?? 0),
        0
      ) ?? 0,
    [orderData]
  );

  const isDisable =
    orderType === OrderImportSourceEnum.MANUAL
      ? !orderLinesCount
      : _.isEmpty(selectedIds) || !orderLinesCount;

  const manualOrderCount = useMemo(
    () =>
      (orderType === OrderImportSourceEnum.MANUAL &&
        orderData?.reduce(
          (currentCount, item) => currentCount + (item?.skuCount ?? 0),
          0
        )) ??
      0,
    [orderData, orderType]
  );

  const confirmMessage = useMemo(() => {
    if (orderType === OrderImportSourceEnum.MANUAL) {
      return (
        <div>
          Are you sure you want to place
          <strong>
            {` `}
            {isPharmConnect ? 'Manual Order' : 'Order'}{' '}
          </strong>{' '}
          with {`${manualOrderCount}`}{' '}
          {Number(manualOrderCount) > 1 ? 'products' : 'product'}
        </div>
      );
    }

    return (
      <div>
        <strong>
          Selected {`${selectedIds.length} ${orderType}`} order PO{' '}
        </strong>
        will be checked out
      </div>
    );
  }, [orderType, selectedIds, manualOrderCount]);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [post, response] = useCheckoutOrdersMutation();

  const checkout = () => {
    if (selectedPrincipal) {
      const { sellerId, isCfa, inviteId } = selectedPrincipal;
      const customerId =
        selectedChannel?.customerId ||
        (isCfa ||
        loggedInUserType === 'sales' ||
        loggedInUserType === 'principal'
          ? selectedCustomer?.id
          : inviteId);
      post({
        sellerWorkspaceId: sellerId,
        customerId,
        poFileIds: selectedIds,
      });
    }
  };

  useEffect(() => {
    if (response.isSuccess && response.data) {
      setOpenConfirmationModal(false);
      setOpenSuccessModal(true);
      postCheckout && postCheckout();
    }
  }, [response]);

  useEffect(() => {
    if (orderType === OrderImportSourceEnum.MANUAL) {
      localStorage.setItem(`${orderType}`, '1');
    } else if (selectedIds.length) {
      localStorage.setItem(`${orderType}`, String(selectedIds.length));
    }
  }, [orderType, orderData, selectedIds]);

  // clear the storage after unmount
  useEffect(() => {
    return () => {
      localStorage.removeItem(OrderImportSourceEnum.MANUAL);
      localStorage.removeItem(OrderImportSourceEnum.UPLOAD);
      localStorage.removeItem(OrderImportSourceEnum.EMAIL);
    };
  }, []);

  const onCloseSuccessModal = () => {
    setOpenSuccessModal(false);
    dispatch(closeExtendedCartModal());
    dispatch(closeCartModal());
  };
  const navigateFunctions = useAppSelector(getNavigateFunctions);
  return (
    <>
      <Button
        onPress={() => !isDisable && setOpenConfirmationModal(true)}
        disabled={isDisable}
        variant={isDisable ? 'plain' : 'gradient'}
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
            color: isDisable ? theme.disabledButton.text : colors.white.color,
          },
        ]}
      />
      <ConfirmationModal
        open={openConfirmationModal}
        onClose={() => setOpenConfirmationModal(false)}
        onCheckout={checkout}
        isLoading={response.isLoading}
        confirmMessage={confirmMessage}
      />
      <SuccessModal
        open={openSuccessModal}
        onClose={() => setOpenSuccessModal(false)}
        successMessage={
          <Text
            style={{
              fontSize: 16,
              ...theme.fontConfig.regular,
              color: theme.text.primary,
              width: '70%',
              textAlign: 'center',
            }}
          >
            <strong>
              {response?.data?.orders?.length ??
                Number(localStorage.getItem(`${orderType}`))}{' '}
              {/* just added zero to ignore type error */}
              {response?.data?.orders && response?.data?.orders?.length > 1
                ? 'Orders'
                : 'Order'}{' '}
            </strong>
            has been created and submitted successfully.
          </Text>
        }
        buttonText={'Go to Orders'}
        onButtonPress={() => {
          onCloseSuccessModal();
          navigateFunctions.navigateToOrders();
        }}
      />
    </>
  );
};

export default CheckoutButton;
