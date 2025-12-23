import React from 'react';
import HeaderWithIcon from '../header-with-icon';
import { SHARED_SVGS } from '../../../../../../../shared/src/lib/assets';
import { DispatchNoteDetailState } from '../../dispatch-note-detail-drawer';
import { useDispatchNoteDetails } from '../../hooks/useDispatchDetails';

interface UploadDispatchDocumentProps {
  dispatchNoteDetails: DispatchNoteDetailState;
  getDispatchDocuments: () => void;
}

const UploadDispatchDocument = (props: UploadDispatchDocumentProps) => {
  const { dispatchNoteDetails, getDispatchDocuments } = props;
  return (
    <div className="dispatch-note-detail-box">
      {/* {dispatchNoteDetails.docs !== null && (
        <div className="dispatch-note-detail-file">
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
          <img
            alt="download"
            style={{ cursor: 'pointer' }}
            onClick={getDispatchDocuments}
            src={SHARED_SVGS.DownloadBlue}
          />
        </div>
      )} */}
      <HeaderWithIcon
        heading={{
          text: 'Dispatch details',
          fontColor: '#1D1D22',
          fontSize: '14px',
          fontStyle: 'semibold',
        }}
      />
      <div className="dispatch-note-detail-details-con newCon">
        <div className="flex-coln">
          <HeaderWithIcon
            heading={{
              text: 'AWB / LR / Docket Number',
              icon: SHARED_SVGS.profieIconSvg,
            }}
            subHead={[{ text: dispatchNoteDetails.awbLrDocketNumber ?? 'N/A' }]}
          />
          {/* <HeaderWithIcon
            heading={{ text: 'Total Weight', icon: SHARED_SVGS.Weight }}
            subHead={[
              {
                text: dispatchNoteDetails.totalWeight,
              },
            ]}
          /> */}
          <HeaderWithIcon
            heading={{
              text: 'Dispatch Date',
              icon: SHARED_SVGS.CalendarIcon,
              size: 14,
            }}
            subHead={[
              {
                text: dispatchNoteDetails.dispatchDate || 'N/A',
              },
            ]}
          />
        </div>
        <div className="flex-coln">
          <HeaderWithIcon
            heading={{ text: 'Number of boxes', icon: SHARED_SVGS.Assets }}
            subHead={[{ text: dispatchNoteDetails.totalBox ?? 'N/A' }]}
          />
          <HeaderWithIcon
            heading={{
              text: 'Delivery Date',
              icon: SHARED_SVGS.CalendarIcon,
              size: 14,
            }}
            subHead={[
              {
                text: dispatchNoteDetails.deliveryDate ?? 'N/A',
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default UploadDispatchDocument;
