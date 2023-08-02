import {
  PoSummary,
  getPrincipalWorkspaceDetails,
  useCheckoutOrdersMutation,
  useAppSelector,
  getSelectedCustomerDetails,
  PoFile,
  dispatch,
  closeExtendedCartModal,
  closeCartModal,
  getSelectedPrincipalAccount,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  OrderImportSourceEnum,
  PHARMA_CFA_COMMERCE_APP_ROUTES,
  PHARMA_ROUTES,
  PHARMA_ROUTES_VARIABLES,
  Strings,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useState, useEffect, useMemo } from 'react';
import ConfirmationModal from '../confirmation-modal/confirmation-modal';
import SuccessModal from '../success-modal/success-modal';
import { Text } from 'react-native';
import { useNavigate } from 'react-router-dom';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

/* eslint-disable-next-line */
export interface CheckoutButtonProps {
  summary?: PoSummary;
  selectedIds: string[];
  orderType?: OrderImportSourceEnum;
  orderData?: PoFile[];
}

export const CheckoutButton: React.FC<CheckoutButtonProps> = ({
  summary,
  selectedIds,
  orderType,
  orderData,
}) => {
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
  const cfaView = selectedPrincipal.isCfa;

  const navigate = useNavigate();
  const loggedInUserType = useGetLoggedInUserType();
  const orderLinesCount = useMemo(
    () =>
      orderData?.reduce(
        (currentCount, item) => currentCount + (item.skuCount ?? 0),
        0
      ) ?? 0,
    [orderData]
  );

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

  // this is calculating selected order lines for  email or upload order
  const selectedOrderCount = useMemo(() => {
    let cnt = 0;
    orderType !== OrderImportSourceEnum.MANUAL &&
      orderData &&
      orderData.forEach((order) => {
        selectedIds.forEach((id) => {
          if (id === order.id) {
            order?.lines?.forEach((orderLine) => {
              if (orderLine.quantity > 0) {
                cnt += 1;
              }
            });
          }
        });
      });

    return cnt;
  }, [orderData, selectedIds, orderType]);

  const confirmMessage = useMemo(() => {
    if (orderType === OrderImportSourceEnum.MANUAL) {
      return (
        <div>
          Are you sure you want to place
          <strong>{` `}Manual Order </strong> with {`${manualOrderCount}`}{' '}
          {Number(manualOrderCount) > 1 ? 'products' : 'product'}
        </div>
      );
    }

    return (
      <div>
        <strong>
          {' '}
          selected {`${selectedIds.length} ${orderType}`} order PO{' '}
        </strong>{' '}
        with {`${selectedOrderCount}`} products will be checked out
      </div>
    );
  }, [orderType, selectedIds, manualOrderCount, selectedOrderCount]);

  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  const [openSuccessModal, setOpenSuccessModal] = useState(false);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [post, response] = useCheckoutOrdersMutation();

  const checkout = () => {
    if (selectedPrincipal) {
      const { sellerId, isCfa, inviteId } = selectedPrincipal;
      const customerId = isCfa ? selectedCustomer?.id : inviteId;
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

  return (
    <>
      <Button
        onPress={() =>
          !_.isEmpty(selectedIds) && setOpenConfirmationModal(true)
        }
        disabled={_.isEmpty(selectedIds) || !orderLinesCount}
        variant={
          _.isEmpty(selectedIds) || !orderLinesCount ? 'plain' : 'gradient'
        }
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
      <ConfirmationModal
        open={openConfirmationModal}
        onClose={() => setOpenConfirmationModal(false)}
        onCheckout={checkout}
        isLoading={response.isLoading}
        confirmMessage={confirmMessage}
      />
      <SuccessModal
        open={openSuccessModal}
        onClose={onCloseSuccessModal}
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
              Orders{' '}
            </strong>
            has been created and submitted successfully.
          </Text>
        }
        buttonText={'Go to Orders'}
        onButtonPress={() => {
          onCloseSuccessModal();
          if (cfaView) {
            navigate(PHARMA_CFA_COMMERCE_APP_ROUTES.ORDERS_LIST);
          } else if (loggedInUserType === 'distributor') {
            selectedPrincipalName &&
              navigate(
                PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(
                  selectedPrincipalName
                ) + PHARMA_ROUTES.ORDERS_LIST
              );
          }
        }}
      />
    </>
  );
};

export default CheckoutButton;
