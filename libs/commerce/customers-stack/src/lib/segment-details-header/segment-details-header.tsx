import { SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { DualButton, GetString } from '@zonofi/zo-components';
import React from 'react';

interface SegmentDetailsHeader {
  onCreateSegment: () => void;
  onUpdateSegment: () => void;
  getPrimaryButtonStatus: () => boolean;
  fromSegmentEdit: boolean;
  setIsEdit: (val: boolean) => void;
  isEdit: boolean;
  goToSegmentList: () => void;
}

export const SegmentDetailsHeader: React.FC<SegmentDetailsHeader> = ({
  onCreateSegment,
  onUpdateSegment,
  getPrimaryButtonStatus,
  fromSegmentEdit,
  setIsEdit,
  isEdit,
  goToSegmentList,
}) => {
  return (
    <div className="dynamic-segment-details-header">
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenterJcSpaceBetn,
          width: '75%',
        }}
      >
        <>
          <div className="dynamic-segment-details-header-back-icon">
            <img
              alt="back-btn"
              src={SHARED_SVGS.LeftArrowIcon}
              height={'20px'}
              width={'20px'}
              onClick={() => {
                goToSegmentList();
              }}
              style={{
                cursor: 'pointer',
              }}
            />
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
              }}
            >
              <GetString
                text={
                  fromSegmentEdit ? 'South Customers' : 'Create Dynamic Segment'
                }
                fontSize="16px"
                fontStyle="semibold"
              />
              {fromSegmentEdit && (
                <GetString
                  text={
                    'Automatically includes customers who haven’t placed any orders in the last 30 days. This segment updates daily to reflect the most recent data.'
                  }
                  fontSize="12px"
                />
              )}
            </div>
          </div>
        </>
      </div>

      {fromSegmentEdit && !isEdit ? (
        <DualButton
          primary={{
            text: 'Edit',
            onClick: () => {
              setIsEdit(true);
            },
            icon: (
              <img
                src={SHARED_SVGS.EditPencilIconWhite}
                alt=""
                style={{
                  height: 20,
                  width: 20,
                  ...globalStyles.mR8,
                }}
              />
            ),
            styles: { padding: '0px 16px' },
            font: 'semibold',
            width: '194px',
            height: '44px',
            borderRadius: '4px',
            disabled: !getPrimaryButtonStatus(),
            backgroundColor: !getPrimaryButtonStatus() ? '#7EC8F1' : '#32A7E8',
          }}
        />
      ) : (
        <DualButton
          primary={{
            text: 'Cancel',
            onClick: () => {
              if (fromSegmentEdit) {
                setIsEdit(false);
              } else {
                goToSegmentList();
              }
            },
            styles: { padding: '0px 16px' },
            font: 'semibold',
            borderRadius: '4px',
            border: 'solid 1px #32A7E8',
            width: '100%',
            height: '44px',
            fontColor: '#32A7E8',
            backgroundColor: 'transparent',
            disabled: !getPrimaryButtonStatus(),
          }}
          buttonStyles={{ width: '36.2%' }}
          secondary={{
            text: fromSegmentEdit ? 'Save' : 'Create',
            onClick: () => {
              if (fromSegmentEdit) {
                onUpdateSegment();
              } else {
                onCreateSegment();
              }
            },
            width: '100%',
            height: '44px',
            styles: { padding: '0px 16px' },
            font: 'semibold',
            borderRadius: '4px',
            disabled: !getPrimaryButtonStatus(),
            backgroundColor: !getPrimaryButtonStatus() ? '#7EC8F1' : '#32A7E8',
          }}
        />
      )}
    </div>
  );
};
