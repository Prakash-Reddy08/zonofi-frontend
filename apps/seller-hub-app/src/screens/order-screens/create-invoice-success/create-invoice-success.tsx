import React from 'react';
import './create-invoice-success.scss';
import { onClickBackToWhatsapp, SVGS, Text, View } from '@zonofi/seller-hub';
import { useSearchParams } from 'react-router-dom';
import { getCustomerInvite, useAppSelector } from '@zonofi/zono-money-store';
import { ReactComponent as ShareIcon } from '@zonofi/svg-icons/share.svg';

export const CreateInvoiceSucessScreen: React.FC = () => {
  const [searchParams] = useSearchParams();
  const orderNo = searchParams.get('orderNo');
  const invoiceNumber = searchParams.get('invoiceNo');
  const inviteDetails = useAppSelector(getCustomerInvite);

  const { seller, waConfig } = inviteDetails;

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share();
        console.log('shared successfully');
      } catch (e) {
        console.error('Error sharing:', e);
      }
    }
  };

  const handleGoToWhatsAppClick = () => {
    console.log(
      'whatsAppPhoneNo, WorkspaceId',
      inviteDetails,
      waConfig?.whatsappPhoneNo,
      seller?.workspaceId
    );
    onClickBackToWhatsapp({
      whatsappPhoneNo: waConfig?.whatsappPhoneNo,
      workspaceId: seller?.workspaceId,
    });
  };

  return (
    <View className="create-invoice-success">
      <View className="create-invoice-success-container">
        <View className="create-invoice-success-container-display">
          <img src={SVGS.SuccesIcon} alt="" width={120} height={120} />
          <View className="create-invoice-success-container-display-content">
            <Text className="create-invoice-success-container-display-content-text font-semibold">
              Invoice Upload Successfully!
            </Text>
            <Text className="create-invoice-success-container-display-content-description font-regular">
              #{orderNo} has been dispatched Successfully
            </Text>
            <Text className="create-invoice-success-container-display-content-description font-regular">
              Invoice Number: {invoiceNumber}
            </Text>
          </View>
        </View>
        <View className="create-invoice-success-container-button">
          <View
            className="create-invoice-success-container-button-go-to-whatsapp"
            onPress={handleGoToWhatsAppClick}
          >
            <Text className="create-invoice-success-container-button-go-to-whatsapp-text font-semibold">
              Go To WhatsApp
            </Text>
          </View>
          {/* <View
            className="create-invoice-success-container-button-share"
            onPress={handleShare}
          >
            <ShareIcon width={20} height={20} color="black" />
            <Text className="create-invoice-success-container-button-share-text font-semibold">
              Share
            </Text>
          </View> */}
        </View>
      </View>
    </View>
  );
};
