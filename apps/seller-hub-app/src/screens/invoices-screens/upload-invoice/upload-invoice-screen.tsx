import React, { useState } from 'react';
import { ScreenWrapper } from '../../layout';
import {
  FileUploadOutput,
  getExtraDetails,
  useAppSelector,
} from '@zonofi/zono-money-store';
import './upload-invoice-screen.scss';
import { HeaderCard, UploadMediaView } from '@zonofi/seller-hub/components';
import { PaymentModalGroup, useMediaHandlers } from '@zonofi/seller-hub';

export const UploadInvoiceScreen: React.FC = () => {
  const customerDetails = useAppSelector(getExtraDetails);

  const [uploadedMedia, setUploadedMedia] = useState<FileUploadOutput[]>([]);
  const {
    selectedMedia,
    activeModal,
    imageParseState,
    onMediaPress,
    onThreeDotPress,
    mediaActions,
    uploadMediaActions,
    setActiveModal,
  } = useMediaHandlers({
    setUploadedMedia,
  });

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Upload Invoice',
          subtitle: customerDetails?.customerName || '',
        }}
        disableScroll
      >
        <div className="upload-invoice-view">
          <div>
            <HeaderCard
              title="INVOICE DOCUMENT"
              subtitle="Upload your invoice receipts. We accept JPG, PDF, PNG upto 5MB"
            />

            <UploadMediaView
              uploadedMedia={uploadedMedia}
              selectedMedia={selectedMedia}
              onUploadPress={() => setActiveModal('MEDIA_UPLOAD')}
              onMediaPress={onMediaPress}
              onThreeDotPress={onThreeDotPress}
              imageIdToParse={imageParseState?.imageIdToParse}
            />
          </div>
        </div>
      </ScreenWrapper>

      <PaymentModalGroup
        activeModal={activeModal}
        selectedMediaItem={selectedMedia ?? undefined}
        onClose={() => setActiveModal('NONE')}
        mediaActions={mediaActions}
        uploadMediaActions={uploadMediaActions}
      />
    </>
  );
};
