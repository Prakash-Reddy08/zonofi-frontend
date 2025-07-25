import React from 'react';
import { CommonModal, SuccessModal } from '../../components';
import { SVGS } from '../../assets';
import { MediaItem } from '@zonofi/zono-money-store';
import { ActionListView } from '../action-view';

interface PaymentModalGroupProps {
  successState: boolean;
  threeDotState: boolean;
  selectedMedia: MediaItem;
  modalState: {
    showImage: boolean;
    showOption: boolean;
  };
  onWhatsAppPress: () => void;
  onCloseMediaModal: () => void;
  onCloseSuccessModal: () => void;
  onViewImagePress: () => void;
}

export const PaymentModalGroup: React.FC<PaymentModalGroupProps> = ({
  successState,
  threeDotState,
  selectedMedia,
  modalState,
  onWhatsAppPress,
  onCloseMediaModal,
  onCloseSuccessModal,
  onViewImagePress,
}) => {
  const mediaAction = [
    {
      icon: SVGS.ViewImage,
      text: 'View Image',
      textClass: 'text-black',
      onPress: onViewImagePress,
    },
  ];

  return (
    <>
      <SuccessModal
        open={successState}
        onClose={onCloseSuccessModal}
        message={'Payment Accepted!'}
        description={'You have successfully accepted the payment.'}
        showShareButton={false}
        onMainTextPress={onWhatsAppPress}
        mainText="Go to WhatsApp"
      />

      <CommonModal
        isVisible={threeDotState}
        title="Actions"
        leftText="Close"
        rightText="Cancel"
        onLeftAction={onCloseMediaModal}
        onRightAction={onCloseMediaModal}
        modalChildrenStyles={{ backgroundColor: '#f0f0f0' }}
        showDivider
      >
        <ActionListView
          actions={mediaAction}
          shouldShowImage={modalState.showImage}
          imageSrc={selectedMedia?.path}
        />
      </CommonModal>
    </>
  );
};
