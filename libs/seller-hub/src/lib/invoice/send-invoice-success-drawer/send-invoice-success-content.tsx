import React from 'react';
import './send-invoice-success-content.scss';
import { Text, View } from '../../common';
import { SVGS } from '@zonofi/seller-hub-svgs/index';
import {
  getCustomerInvite,
  getSelectedItemIds,
  useAppSelector,
} from '@zonofi/zono-money-store';
import { CommonButton } from '../../components';
import { onClickBackToWhatsapp } from '../../helper';

interface SendInvoiceSuccessContentProps {}

export const SendInvoiceSuccessDrawer: React.FC<
  SendInvoiceSuccessContentProps
> = () => {
  const sentInvoices = useAppSelector(getSelectedItemIds);
  const inviteDetails = useAppSelector(getCustomerInvite);

  const { seller, waConfig } = inviteDetails;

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
    <View className="send-invoice-success-drawer">
      <View className="send-invoice-success-drawer-content">
        <View className="send-invoice-success-drawer-content-wrapper">
          <View className="send-invoice-success-drawer-content-wrapper-success-icon">
            <img
              src={SVGS.SuccesIcon}
              width={120}
              height={120}
              alt="send invoice success icon"
            />
          </View>
          <View className="send-invoice-success-drawer-content-wrapper-text">
            <Text className="send-invoice-success-drawer-content-wrapper-text-title font-semibold">
              Invoice Send Successfully
            </Text>
            <Text className="send-invoice-success-drawer-content-wrapper-text-description font-regular">
              {sentInvoices?.length} Invoices been sent successfully
            </Text>
          </View>
        </View>
        <CommonButton
          text="Go To WhatsApp"
          buttonStyle="send-invoice-success-drawer-content-button"
          onPress={handleGoToWhatsAppClick}
          textStyle="send-invoice-success-drawer-content-button-text font-semibold"
        />
      </View>
    </View>
  );
};
