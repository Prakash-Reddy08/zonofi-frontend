import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React from 'react';
import { Strings } from '../../constants';
import {
  dispatch,
  ErrorVariants,
  getCurrentTrip,
  getWorkspaceId,
  showToast,
  StockProductItem,
  useAppSelector,
  useTripStockCreateMutation,
} from '@zonofi/seller-rtk-store';
import { TripConfirmModalWrapper } from '../trip/trip-confirm-modal-wrapper';

interface Props {
  onSuccess: () => void;
  stockProductList: StockProductItem[];
}
export const StockConfirmModal = React.forwardRef<BottomSheetModal, Props>(
  ({ onSuccess, stockProductList }, ref) => {
    //api
    const [createTripStock, createTripStockResponse] =
      useTripStockCreateMutation();
    //redux
    const workspaceId = useAppSelector(getWorkspaceId);
    const tripId = useAppSelector(getCurrentTrip)?.tripId;

    const onClose = () => {
      ref?.current?.dismiss();
    };

    const onCreateTripStock = () => {
      createTripStock({
        tripId: tripId || '',
        sellerWorkspaceId: workspaceId,
        productList: stockProductList,
      });
    };
    React.useEffect(() => {
      if (createTripStockResponse.isSuccess) {
        onClose();
        onSuccess();
      }

      if (createTripStockResponse.isError) {
        onClose();
        dispatch(
          showToast({
            canDisplay: true,
            message:
              createTripStockResponse.error?.data?.message?.message ||
              Strings.SOMETHING_WENT_WRONG,
            type: ErrorVariants.DANGER,
            responseStatus: '',
          })
        );
      }
    }, [createTripStockResponse]);

    return (
      <TripConfirmModalWrapper
        ref={ref}
        onButtonPress={onCreateTripStock}
        buttonText={Strings.I_CONFIRM}
        confirmationText={Strings.STOCK_CONFIRMATION_TEXT}
        subText={Strings.PROCEED_TEXT}
        onClose={onClose}
      />
    );
  }
);
