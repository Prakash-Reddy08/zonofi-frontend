import React from 'react';
import './create-invoice-success.scss';
import {
  FIELD_OPS_ROUTES,
  onClickBackToWhatsapp,
  SELLER_WEBAPP_ROUTES,
  SVGS,
} from '@zonofi/seller-hub';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  APP_TYPE,
  getAppState,
  getCustomerInvite,
  useAppSelector,
} from '@zonofi/zono-money-store';

export const CreateInvoiceSucessScreen: React.FC = () => {
  const navigate = useNavigate();

  const [searchParams] = useSearchParams();
  const orderNo = searchParams.get('orderNo');
  const invoiceNumber = searchParams.get('invoiceNo');

  const inviteDetails = useAppSelector(getCustomerInvite);
  const appState = useAppSelector(getAppState);

  const { seller, waConfig } = inviteDetails;

  const handleGoToWhatsAppClick = () => {
    onClickBackToWhatsapp({
      whatsappPhoneNo: waConfig?.whatsappPhoneNo,
      workspaceId: seller?.workspaceId,
    });
  };

  return (
    <div className="create-invoice-success">
      <div className="create-invoice-success-container">
        <div className="create-invoice-success-container-display">
          <img src={SVGS.SuccesIcon} alt="" width={120} height={120} />
          <div className="create-invoice-success-container-display-content">
            <span className="create-invoice-success-container-display-content-text font-semibold">
              Invoice Upload Successfully!
            </span>
            <span className="create-invoice-success-container-display-content-description font-regular">
              #{orderNo} has been dispatched Successfully
            </span>
            <span className="create-invoice-success-container-display-content-description font-regular">
              Invoice Number: {invoiceNumber}
            </span>
          </div>
        </div>
        <div className="create-invoice-success-container-button">
          <div
            className="create-invoice-success-container-button-go-to-whatsapp"
            onClick={handleGoToWhatsAppClick}
          >
            <span className="create-invoice-success-container-button-go-to-whatsapp-text font-semibold">
              Go To WhatsApp
            </span>
          </div>
          <div
            className="create-invoice-success-container-button-close"
            onClick={() => {
              const routeToNavigate =
                appState === APP_TYPE.FIELDS_OPS
                  ? FIELD_OPS_ROUTES
                  : SELLER_WEBAPP_ROUTES;
              navigate(routeToNavigate.ORDERS_LIST);
            }}
          >
            <span className="font-semibold">Go Back</span>
          </div>
          {/* <div
            className="create-invoice-success-container-button-share"
            onPress={handleShare}
          >
            <ShareIcon width={20} height={20} color="black" />
            <span className="create-invoice-success-container-button-share-text font-semibold">
              Share
            </span>
          </div> */}
        </div>
      </div>
    </div>
  );
};
