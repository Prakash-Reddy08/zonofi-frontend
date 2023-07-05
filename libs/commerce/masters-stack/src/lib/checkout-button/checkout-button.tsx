import {
  PoSummary,
  getPrincipalWorkspaceDetails,
  useCheckoutOrdersMutation,
  useAppSelector,
  getSelectedCustomerDetails,
  PoFile,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  OrderImportSourceEnum,
  Strings,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext, useState, useEffect, useMemo } from 'react';
import ConfirmationModal from '../confirmation-modal/confirmation-modal';
import CheckoutSuccessModal from '../checkout-success-modal/checkout-success-modal';
import { useFocusEffect } from '@react-navigation/native';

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
  const orderLinesCount = useMemo(
    () =>
      (orderData &&
        orderData.reduce(
          // @ts-ignore
          (currentCount, item) => currentCount + (item?.skuCount ?? 0),
          0
        )) ??
      0,
    [orderData]
  );

  const selectedOrderCount = useMemo(() => {
    let cnt = 0;
    orderData &&
      orderData.forEach((order) => {
        selectedIds.forEach((id) => {
          if (id === order.id) {
            // @ts-ignore
            cnt += order?.skuCount ?? 0;
          }
        });
      });

    return cnt;
  }, [orderData, selectedIds]);

  useEffect(() => {
   localStorage.setItem(`${orderType}`, orderType === OrderImportSourceEnum.MANUAL ? String(orderLinesCount) : String(selectedOrderCount))
  },[orderType, orderData, selectedIds])

   // clear the storage after unmount
   useFocusEffect(
    React.useCallback(() => {
      return () => {
        localStorage.removeItem(OrderImportSourceEnum.MANUAL);
        localStorage.removeItem(OrderImportSourceEnum.UPLOAD);
        localStorage.removeItem(OrderImportSourceEnum.EMAIL);
      };
    }, [])
  );

  const confirmMessage = useMemo(() => {
    if (orderType === OrderImportSourceEnum.MANUAL) {
      return (
        <div>
          <strong>{`${orderType}`} order PO </strong> with{' '}
          {`${orderLinesCount}`} products will be checkout
        </div>
      );
    }

    return (
      <div>
        <strong>
          {' '}
          selected {`${selectedIds.length} ${orderType}`} order PO{' '}
        </strong>{' '}
        with {`${selectedOrderCount}`} products will be checkout
      </div>
    );
  }, [orderType, selectedIds, orderLinesCount, selectedOrderCount]);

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

  return (
    <>
      <Button
        onPress={() =>
          !_.isEmpty(selectedIds) && setOpenConfirmationModal(true)
        }
        disabled={_.isEmpty(selectedIds) || !orderLinesCount}
        variant={_.isEmpty(selectedIds) || !orderLinesCount ? 'plain' : 'gradient'}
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
      <CheckoutSuccessModal
        open={openSuccessModal}
        onClose={() => setOpenSuccessModal(false)}
        orderCounts={
           Number(localStorage.getItem(`${orderType}`))
        }
      />
    </>
  );
};

export default CheckoutButton;
