import React from 'react';

import GetString from './getString';
import { DispatchNoteState } from '../create-dispatch-note';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import { ChatMobileLayout } from '@zonofi/seller-design-system';

interface MobilePreviewProps {
  dispatchNoteData: DispatchNoteState;
}
const MobilePreview = (props: MobilePreviewProps) => {
  const { dispatchNoteData } = props;
  const currentChannel = useAppSelector(getCurrentChannel);

  const MobilePreviewObject = {
    dispatchDetails: {
      'AWB, LR, Docket Number': dispatchNoteData.awbLrDocketNumber,
      '🗓️Dispatch Date:': dispatchNoteData.dispatchDate
        .split('-')
        .reverse()
        .join('-'),
      '📦Boxes': dispatchNoteData.totalBox,
      '⏲️Weight': dispatchNoteData.totalWeight,
    },
    otherDetails: {
      'Transporter ': dispatchNoteData.transporterName,
      'Vehicle Number': dispatchNoteData.vehicleNumber,
      'Driver Name': dispatchNoteData.driverName,
      'Driver Phone': dispatchNoteData.driverPhoneNumber,
      'City Name': dispatchNoteData.city,
      'Pincode ': dispatchNoteData.pincode,
      'Full Address': dispatchNoteData.fullAddress,
      'Delivey Terms': dispatchNoteData.deliveryTerms,
    },
  };

  const marginTopBottom = {
    marginBottom: '0px',
    marginTop: '0px',
  };

  return (
    <div className="dispatch-note-mobile-preview">
      {GetString({
        text: 'Buyer Message preview',
        fontSize: '16px',
        marginBottom: '0px',
        marginTop: '0px',
      })}
      <ChatMobileLayout
        chatMobileStyle={{
          alignItems: 'normal',
          flexDirection: 'column-reverse',
        }}
      >
        <div className="dispatch-note-message-template">
          {GetString({
            text: currentChannel.channelName,
            fontSize: '12px',
            fontStyle: 'semibold',
            ...marginTopBottom,
          })}
          <br />
          {/* Dispatch Details Section */}
          <span role="img" aria-label="">
            🚚{' '}
            {GetString({
              text: 'Dispatch Note',
              fontSize: '12px',
              fontStyle: 'semibold',
              marginBottom: '8px',
              marginTop: '0px',
            })}
          </span>
          <div style={{ margin: '5px 0px', border: '0.5px dashed #1D1D22' }} />
          {Object.entries(MobilePreviewObject.dispatchDetails).map(
            ([key, value]) =>
              value ? (
                <div key={key}>
                  {GetString({
                    text: `${key} : `,
                    fontSize: '12px',
                    ...marginTopBottom,
                  })}
                  {GetString({
                    text: value,
                    fontSize: '12px',
                    fontStyle: 'semibold',
                    ...marginTopBottom,
                  })}
                </div>
              ) : null
          )}

          {/* Line break */}
          <div style={{ margin: '5px 0px', border: '0.5px dashed #1D1D22' }} />

          {/* Other Details Section */}
          {GetString({
            text: 'Other Details',
            fontSize: '12px',
            fontStyle: 'semibold',
            marginBottom: '8px',
            marginTop: '0px',
          })}
          <br />
          {Object.entries(MobilePreviewObject.otherDetails).map(
            ([key, value]) =>
              value ? (
                <div key={key}>
                  {GetString({
                    text: `${key} : `,
                    fontSize: '12px',
                    ...marginTopBottom,
                  })}
                  {GetString({
                    text: value,
                    fontSize: '12px',
                    fontStyle: 'semibold',
                    ...marginTopBottom,
                  })}
                </div>
              ) : null
          )}
        </div>
      </ChatMobileLayout>
    </div>
  );
};

export default MobilePreview;
