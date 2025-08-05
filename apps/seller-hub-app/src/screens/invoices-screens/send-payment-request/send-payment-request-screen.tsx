import { PaymentMethodsList } from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../../layout';
import { useNavigate } from 'react-router-dom';

export const SendPaymentRequestScreen: React.FC = () => {
  const navigate = useNavigate();
  const onSendPaymentRequest = () => {};

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Send Payment Request',
          onLeftPress: () => {
            navigate(-1);
          },
        }}
      >
        <PaymentMethodsList onSendPaymentRequest={onSendPaymentRequest} />
      </ScreenWrapper>
      {/* <BottomModal
        children={<SendInvoiceSuccessDrawer />}
        isVisible={showSendInvoiceSuccessModal}
        onLeftAction={() => {
          setShowSendInvoiceSuccessModal(false);
          dispatch(clearSelectedItemsMap());
          dispatch(clearSelectedItemIds());
          navigate(SELLER_WEBAPP_ROUTES.INVOICES_LIST);
        }}
        showHeader={false}
        showDivider={false}
      /> */}
    </>
  );
};
