import { FileUploadOutput } from '@zonofi/zono-money-store';
import { BottomModal } from '../../components';
import { ActionListView } from '../action-view';

interface PaymentModalGroupProps {
  isMediaActionModalVisible: boolean;
  onCloseMediaActionModal: () => void;

  isMediaUploadModalVisible: boolean;
  onCloseMediaUploadModal: () => void;

  selectedMediaItem?: FileUploadOutput;

  mediaActionState: {
    isActionOptionsVisible: boolean;
    isImagePreviewVisible: boolean;
  };

  mediaActions: any[];
  uploadMediaActions: any[];
}

export const PaymentModalGroup: React.FC<PaymentModalGroupProps> = ({
  isMediaActionModalVisible,
  onCloseMediaActionModal,
  isMediaUploadModalVisible,
  onCloseMediaUploadModal,
  selectedMediaItem,
  mediaActionState,
  mediaActions,
  uploadMediaActions,
}) => {
  return (
    <>
      <BottomModal
        isVisible={isMediaActionModalVisible}
        title="Actions"
        leftText="Close"
        rightText="Cancel"
        onLeftAction={onCloseMediaActionModal}
        onRightAction={onCloseMediaActionModal}
        modalChildrenStyles={{ backgroundColor: '#f0f0f0' }}
        showDivider
      >
        <ActionListView
          actions={mediaActions}
          shouldShowImage={mediaActionState.isImagePreviewVisible}
          imageSrc={selectedMediaItem?.uri as string}
        />
      </BottomModal>

      <BottomModal
        isVisible={isMediaUploadModalVisible}
        title="Actions"
        leftText="Close"
        rightText="Cancel"
        onLeftAction={onCloseMediaUploadModal}
        onRightAction={onCloseMediaUploadModal}
        modalChildrenStyles={{ backgroundColor: '#f0f0f0' }}
        showDivider
      >
        <ActionListView actions={uploadMediaActions} />
      </BottomModal>
    </>
  );
};
