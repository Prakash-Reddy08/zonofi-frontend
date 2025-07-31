import { FileUploadOutput } from '@zonofi/zono-money-store';
import { BottomModal } from '../../components';
import { ActionListView } from '../action-view';

interface PaymentModalGroupProps {
  showMediaActionModal: boolean;
  onMediaActionClose: () => void;
  showUploadActionModal: boolean;
  onUploadActionClose: () => void;
  selectedMedia?: FileUploadOutput;
  modalActionState: {
    showActionOption: boolean;
    showImage: boolean;
  };
  mediaAction: any[];
  uploadMediaAction: any[];
}

export const PaymentModalGroup: React.FC<PaymentModalGroupProps> = ({
  showMediaActionModal,
  onMediaActionClose,
  showUploadActionModal,
  onUploadActionClose,
  selectedMedia,
  modalActionState,
  mediaAction,
  uploadMediaAction,
}) => {
  return (
    <>
      <BottomModal
        isVisible={showMediaActionModal}
        title="Actions"
        leftText="Close"
        rightText="Cancel"
        onLeftAction={onMediaActionClose}
        onRightAction={onMediaActionClose}
        modalChildrenStyles={{ backgroundColor: '#f0f0f0' }}
        showDivider
      >
        <ActionListView
          actions={mediaAction}
          shouldShowImage={modalActionState.showImage}
          imageSrc={selectedMedia?.uri as string}
        />
      </BottomModal>

      <BottomModal
        isVisible={showUploadActionModal}
        title="Actions"
        leftText="Close"
        rightText="Cancel"
        onLeftAction={onUploadActionClose}
        onRightAction={onUploadActionClose}
        modalChildrenStyles={{ backgroundColor: '#f0f0f0' }}
        showDivider
      >
        <ActionListView actions={uploadMediaAction} />
      </BottomModal>
    </>
  );
};
