import { FileUploadOutput } from '@zonofi/zono-money-store';
import { BottomModal } from '../../components';
import { ActionListView } from '../action-view';
import { MediaActiveModal } from '../../types';

interface PaymentModalGroupProps {
  activeModal: MediaActiveModal;
  selectedMediaItem?: FileUploadOutput;
  onClose: () => void;
  mediaActions: any[];
  uploadMediaActions: any[];
}

export const PaymentModalGroup: React.FC<PaymentModalGroupProps> = ({
  activeModal,
  selectedMediaItem,
  onClose,
  mediaActions,
  uploadMediaActions,
}) => {
  const isActionModal =
    activeModal === 'MEDIA_ACTIONS' || activeModal === 'IMAGE_PREVIEW';
  const isUploadModal = activeModal === 'MEDIA_UPLOAD';
  const shouldShowImage = activeModal === 'IMAGE_PREVIEW';

  return (
    <>
      <BottomModal
        isVisible={isActionModal}
        title="Actions"
        leftText="Close"
        onLeftAction={onClose}
        onRightAction={onClose}
        modalChildrenStyles={{ backgroundColor: '#f0f0f0' }}
        showDivider
        leftTextStyle="close-text"
      >
        <ActionListView
          actions={mediaActions}
          shouldShowImage={shouldShowImage}
          imageSrc={selectedMediaItem?.uri as string}
        />
      </BottomModal>

      <BottomModal
        isVisible={isUploadModal}
        title="Actions"
        leftText="Close"
        onLeftAction={onClose}
        onRightAction={onClose}
        modalChildrenStyles={{ backgroundColor: '#f0f0f0' }}
        showDivider
        leftTextStyle="close-text"
      >
        <ActionListView actions={uploadMediaActions} />
      </BottomModal>
    </>
  );
};
