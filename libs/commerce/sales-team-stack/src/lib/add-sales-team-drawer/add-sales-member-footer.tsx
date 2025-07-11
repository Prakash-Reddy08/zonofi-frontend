import { SHARED_SVGS } from '@zonofi/shared';
import { ZoButton } from '@zonofi/zo-components';
import React from 'react';

interface AddSalesMemberFooterProps {
  submitForm: () => void;
  setOpen: () => void;
}

export const AddSalesMemberFooter: React.FC<AddSalesMemberFooterProps> = ({
  submitForm,
  setOpen,
}) => {
  return (
    <div
      className="form-actions"
      style={{
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: '1rem',
        paddingLeft: '24px',
        paddingRight: '24px',
        borderTop: '1px solid #e5e7eb',
        display: 'flex',
        justifyContent: 'space-around',
        zIndex: 99,
        margin: 0,
        width: '100%',
        boxSizing: 'border-box',
        backgroundColor: '#132c45',
      }}
    >
      <div style={{ width: '48%' }}>
        <ZoButton
          className="font-semiBold"
          style={{ width: '100%' }}
          label="Cancel"
          variant="secondaryDanger"
          size="medium"
          shape="squared"
          startIcon={<SHARED_SVGS.CloseRedIcon width={16} height={16} />}
          // endIcon={<ArrowForwardIcon />}
          onClick={() => {
            setOpen();
          }}
          //     if (isTourActive) {
          //       if (currentTourStepIndex === 4) {
          //         dispatch(updateActiveTourTooltipIndex(6));
          //       }
          //       if ([8, 9].includes(currentTourStepIndex)) {
          //         onCancel();
          //         dispatch(
          //           updateActiveTourTooltipIndex(currentTourStepIndex + 2)
          //         );
          //         dispatch(updateShowChecklistCompletionModal(1));
          //       }
          //       const checklistItemId = tourDataFromFirebase?.find(
          //         (tour) => tour.order === activeChecklistItemIndex
          //       )?.id;
          //       checklistItemId && updateTourProgress(checklistItemId);
          //     } else {
          //       onCancel();
          //     }
          //   }}
        />
      </div>
      <div style={{ position: 'relative', flex: 1, width: '48%' }}>
        <ZoButton
          className="customer-details-add-customer-button font-semiBold"
          style={{ width: '100%' }}
          label={'Add Member'}
          variant="primary"
          size="medium"
          shape="squared"
          //   startIcon={isLoading ? null : <Check size={20} />}
          //   isLoading={isLoading}
          // disabled={isLoading || isLoadingProduct}
          onClick={() => {
            submitForm();
          }}
        />
        {/* {[4, 9].includes(currentTourStepIndex) && isTourActive && (
              <CustomBeacon style={{ top: '10%', left: '50%' }} />
            )} */}
      </div>
    </div>
  );
};
