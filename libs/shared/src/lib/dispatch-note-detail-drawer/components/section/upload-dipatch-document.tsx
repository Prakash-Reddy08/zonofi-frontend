import React from 'react';
import HeaderWithIcon from '../header-with-icon';
import { SHARED_SVGS } from '../../../assets';
import { DispatchNoteDetailState } from '../../dispatch-note-detail-drawer';

interface UploadDispatchDocumentProps {
  dispatchNoteDetails: DispatchNoteDetailState;
}

const UploadDispatchDocument = (props: UploadDispatchDocumentProps) => {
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
      <div style={{ display: 'flex', flexDirection: 'row', gap: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <HeaderWithIcon
            heading={{ text: 'AWB / LR / Docket Number' }}
            subHead={[{ text: '384983DUE9384' }]}
          />
          <HeaderWithIcon
            heading={{ text: 'Delivery Date' }}
            subHead={[{ text: '05/10/2024', icon: SHARED_SVGS.CalendarIcon }]}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <HeaderWithIcon
            heading={{ text: 'Box' }}
            subHead={[{ text: '10', icon: SHARED_SVGS.Assets }]}
          />

          <HeaderWithIcon
            heading={{ text: 'Dispatch Date' }}
            subHead={[{ text: '05/10/2024', icon: SHARED_SVGS.CalendarIcon }]}
          />
        </div>
      </div>
    </div>
  );
};

export default UploadDispatchDocument;
