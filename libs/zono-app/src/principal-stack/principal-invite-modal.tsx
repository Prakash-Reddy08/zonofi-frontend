import { BottomSheetModal } from '@gorhom/bottom-sheet';
import React, { MutableRefObject, forwardRef } from 'react';
import { BlurBackground } from '../common';
import { InviteModalDetails } from '../types';
import { PrincipalInviteModalView } from './principal-invite-modal-view';

interface PrincipalInviteModalProps {
  selectedInviteDetails: InviteModalDetails;
  navigation: any;
}

export const PrincipalInviteModal = forwardRef(
  (
    props: PrincipalInviteModalProps,
    ref: MutableRefObject<BottomSheetModal>
  ) => {
    const { selectedInviteDetails, navigation } = props;
    const snapPoints = React.useMemo(() => ['50%', '90%'], []);
    const backdropComponent = React.useCallback(() => <BlurBackground />, []);

    return (
      <BottomSheetModal
        ref={ref}
        index={1}
        snapPoints={snapPoints}
        backdropComponent={backdropComponent}
      >
        <PrincipalInviteModalView
          navigation={navigation}
          selectedInviteDetails={selectedInviteDetails}
          bottomSheetRef={ref}
        />
      </BottomSheetModal>
    );
  }
);
