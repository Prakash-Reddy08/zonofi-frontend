import React from 'react';
import HeaderWithIcon from '../header-with-icon';
import { SHARED_SVGS } from '../../../assets';
import { DispatchNoteDetailState } from '../../dispatch-note-detail-drawer';

interface UploadDispatchDocumentProps {
  dispatchNoteDetails: DispatchNoteDetailState;
}

const UploadDispatchDocument = (props: UploadDispatchDocumentProps) => {
  const { dispatchNoteDetails } = props;
  return (
    <div className="dispatch-note-detail-box">
      <HeaderWithIcon
        heading={{
          text: 'Upload dispatch note document',
          fontColor: '#1D1D22',
          fontSize: '14px',
          fontStyle: 'semibold',
        }}
      />
      {/* <div className="dispatch-note-detail-file">
        <HeaderWithIcon
          heading={{
            text: '384983DUE9384.pdf',
            fontColor: '#1D1D22',
            fontSize: '12px',
            fontStyle: 'semibold',
          }}
          subHead={[
            {
              text: 'Dispatch Note • PDF • 3 MB',
              fontSize: '10px',
              fontColor: '#808285',
            },
          ]}
        />
        <img alt="download" src={SHARED_SVGS.DownloadIcon} />
      </div> */}
      <HeaderWithIcon
        heading={{
          text: 'Dispatch details',
          fontColor: '#1D1D22',
          fontSize: '14px',
          fontStyle: 'semibold',
        }}
      />
      <div className="dispatch-note-detail-details-con">
        <div className="flex-coln">
          <HeaderWithIcon
            heading={{ text: 'AWB / LR / Docket Number' }}
            subHead={[{ text: dispatchNoteDetails.awbLrDocketNumber }]}
          />
          <HeaderWithIcon
            heading={{ text: 'Total Weight' }}
            subHead={[{ text: dispatchNoteDetails.totalWeight, icon: SHARED_SVGS.Weight }]}
          />
          <HeaderWithIcon
            heading={{ text: 'Delivery Date' }}
            subHead={[
              {
                text: dispatchNoteDetails.deliveryDate,
                icon: SHARED_SVGS.CalendarIcon,
              },
            ]}
          />
        </div>
        <div className="flex-coln">
          <HeaderWithIcon
            heading={{ text: 'Box' }}
            subHead={[{ text: dispatchNoteDetails.totalBox, icon: SHARED_SVGS.Assets }]}
          />

          <HeaderWithIcon
            heading={{ text: 'Dispatch Date' }}
            subHead={[
              {
                text: dispatchNoteDetails.dispatchDate || 'N/A',
                icon: SHARED_SVGS.CalendarIcon,
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default UploadDispatchDocument;
