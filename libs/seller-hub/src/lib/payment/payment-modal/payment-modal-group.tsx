import React from 'react';
import './payment-modal-group.scss';
import { CommonModal, SuccessModal } from '../../components';
import { TouchableOpacity, View, Text } from '../../common';
import { SVGS } from '../../assets';
import { MediaItem } from '@zonofi/zono-money-store';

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
        <View
          className={`modal-image-container ${
            modalState.showImage && 'image-centre'
          }`}
        >
          {modalState?.showOption ? (
            <TouchableOpacity
              onPress={onViewImagePress}
              className="modal-view-image"
            >
              <img src={SVGS.ViewImage} />
              <Text className="modal-view-image--text font-regular">
                {'View Image'}
              </Text>
            </TouchableOpacity>
          ) : (
            <img src={selectedMedia?.path} className="modal-image" />
          )}
        </View>
      </CommonModal>
    </>
  );
};
