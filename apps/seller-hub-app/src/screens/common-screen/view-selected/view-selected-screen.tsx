import React, { useMemo } from 'react';
import {
  BottomModal,
  CommonButton,
  DispatchNoteCard,
  PaymentCard,
  SendInvoiceSuccessDrawer,
  SendSelectedType,
  useSendSelectedCall,
  OrderCard,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../layout';
import {
  DispatchList,
  getSelectedItems,
  Payment,
  useAppSelector,
  OrderDataResponse,
} from '@zonofi/zono-money-store';
import './view-selected-screen.scss';

interface ViewSelectedScreenProps {
  type: SendSelectedType;
}

const VIEW_SELECTED_CONFIG = {
  [SendSelectedType.ORDER]: {
    title: 'Send Order Receipt',
    successHeading: 'Order Receipt Sent Successfully!',
    successLabel: 'Order Receipt',
    renderItem: (item: OrderDataResponse) => <OrderCard item={item} />,
  },
  [SendSelectedType.PAYMENT]: {
    title: 'Send Payment',
    successHeading: 'Payment Sent Successfully!',
    successLabel: 'Payment',
    renderItem: (item: Payment) => <PaymentCard item={item} />,
  },
  [SendSelectedType.DISPACH_NOTE]: {
    title: 'Send Dispatch Note',
    successHeading: 'Dispatch Note Sent Successfully!',
    successLabel: 'Dispatch Note',
    renderItem: (item: DispatchList) => <DispatchNoteCard item={item} />,
  },
};

export const ViewSelectedScreen: React.FC<ViewSelectedScreenProps> = ({
  type,
}) => {
  const selectedItems = useAppSelector(getSelectedItems);
  const { onSendApiCall, isLoading, showSuccessModal, onSuccessClose } =
    useSendSelectedCall(selectedItems, type);

  const config = VIEW_SELECTED_CONFIG[type];
  const successDescription = useMemo(() => {
    const count = selectedItems.length;
    return `${count} ${config.successLabel}${
      count > 1 ? 's have' : ' has'
    } been sent successfully`;
  }, [selectedItems, config]);

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: config.title,
        }}
      >
        <div className="view-selected">
          {selectedItems.map((item) => (
            <React.Fragment key={item.id}>
              {config.renderItem(item)}
            </React.Fragment>
          ))}
        </div>
      </ScreenWrapper>
      {selectedItems.length > 0 && (
        <div className="view-selected-footer">
          <CommonButton
            text={'Send'}
            onPress={onSendApiCall}
            loading={isLoading}
            spinnerColor="white"
            buttonStyle="view-selected-footer--button"
            spinnerSize={20}
          />
        </div>
      )}
      <BottomModal
        isVisible={showSuccessModal}
        onLeftAction={onSuccessClose}
        showHeader={false}
        showDivider={false}
      >
        <SendInvoiceSuccessDrawer
          successHeading={config.successHeading}
          successDescription={successDescription}
        />
      </BottomModal>
    </>
  );
};
