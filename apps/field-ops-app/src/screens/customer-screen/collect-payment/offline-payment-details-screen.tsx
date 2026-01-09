import React, { useMemo, useState } from 'react';
import {
  dispatch,
  FileUploadOutput,
  getOfflinePaymentDetails,
  updateEditPaymentDetails,
  updatePaymentCustomerInfo,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { ScreenWrapper } from '../../layout';
import {
  ActionListView,
  BottomModal,
  FIELD_OPS_ROUTES,
  mapOfflinePaymentDetails,
  NetworkStatus,
  PaymentDetailsCard,
  PaymentInvoiceCard,
  PaymentMediaCard,
  SVGS,
  TouchableOpacity,
} from '@zonofi/seller-hub';
import './offline-payment-details.scss';
import { isEmpty } from 'lodash';
import Popup from 'reactjs-popup';
import { ReactComponent as ThreeDot } from '@zonofi/svg-icons/three-dot.svg';
import { useNavigate } from 'react-router-dom';

export const OfflinePaymentDetailsScreen: React.FC = () => {
  const navigate = useNavigate();
  const [isThreeDotPress, setIsThreeDotPress] = useState(false);
  const [showImage, setShowImage] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<FileUploadOutput>();

  const paymentDetails = useAppSelector(getOfflinePaymentDetails);

  const paymentDetailsList = useMemo(
    () => mapOfflinePaymentDetails(paymentDetails?.data),
    [paymentDetails?.data]
  );

  const mediaAction = [
    {
      icon: SVGS.ViewImage,
      text: 'View Image',
      textClass: 'text-black',
      onPress: () => setShowImage(true),
    },
  ];

  const toolTipAction = useMemo(
    () => [
      {
        icon: SVGS.PencilIcon,
        text: 'Edit',
        onPress: () => {
          const paymentInfo = {
            paymentDetails: paymentDetailsList,
            paymentMedia: paymentDetails?.media,
            paymentInvoice: paymentDetails?.selectedInvoices,
            tempId: paymentDetails?.paymentTempId,
          };
          dispatch(updateEditPaymentDetails(paymentInfo));
          dispatch(
            updatePaymentCustomerInfo({
              customerName: paymentDetails?.customerInfo?.customerName,
              inviteId: paymentDetails?.customerInfo?.customerId,
            })
          );
          navigate(
            `${FIELD_OPS_ROUTES.OFFLINE_COLLECT_PAYMENT}/${paymentDetails?.data?.inviteId}`
          );
        },
      },
    ],
    []
  );

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Payment Details',
          rightIcons: [
            {
              icon: <NetworkStatus />,
              allowCustomStyle: true,
            },
            {
              icon: (
                <Popup
                  trigger={
                    <div className="popup-trigger">
                      <ThreeDot color="#ffffff" />
                    </div>
                  }
                  position="bottom right"
                  closeOnDocumentClick
                  nested
                  arrow={false}
                >
                  <div className="tool-tip-view">
                    {toolTipAction.map((item, index) => (
                      <TouchableOpacity
                        key={index}
                        className="tool-tip-view--content"
                        onPress={item.onPress}
                      >
                        <img src={item.icon} alt="" />
                        <span className="tool-tip-view--text font-semiBold">
                          {item.text}
                        </span>
                      </TouchableOpacity>
                    ))}
                  </div>
                </Popup>
              ),
            },
          ],
        }}
      >
        <div className="offline-payment-details-container">
          {!isEmpty(paymentDetails?.media) && (
            <PaymentMediaCard
              mediaFile={paymentDetails?.media}
              onThreeDotPress={(item) => {
                setIsThreeDotPress(true);
                setShowImage(false);
                setSelectedMedia(item);
              }}
            />
          )}

          {!isEmpty(paymentDetailsList) && (
            <PaymentDetailsCard paymentDetails={paymentDetailsList} />
          )}

          {!isEmpty(paymentDetails?.selectedInvoices) && (
            <PaymentInvoiceCard
              paymentInvoice={paymentDetails?.selectedInvoices}
            />
          )}
        </div>
      </ScreenWrapper>
      <BottomModal
        isVisible={isThreeDotPress}
        title="Actions"
        leftText="Close"
        rightText="Cancel"
        onLeftAction={() => setIsThreeDotPress(false)}
        onRightAction={() => setIsThreeDotPress(false)}
        modalChildrenStyles={{ backgroundColor: '#f0f0f0' }}
        showDivider
      >
        <ActionListView
          actions={mediaAction}
          shouldShowImage={showImage}
          imageSrc={selectedMedia?.uri as string}
        />
      </BottomModal>
    </>
  );
};
