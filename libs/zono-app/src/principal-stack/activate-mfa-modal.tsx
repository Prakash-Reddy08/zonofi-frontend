import {
  BottomSheetModal,
  useBottomSheetDynamicSnapPoints,
} from '@gorhom/bottom-sheet';
import React, { MutableRefObject, forwardRef } from 'react';
import { BlurBackground } from '../common';
import { InviteModalDetails } from '../types';
import { PrincipalInviteModalView } from './principal-invite-modal-view';
import { ActivateMfaModalView } from './activate-mfa-modal-view';

interface ActivateMfaModalProps {
  selectedInviteDetails: InviteModalDetails;
  navigation: any;
}

export const ActivateMfaModal = forwardRef(
  (props: ActivateMfaModalProps, ref: MutableRefObject<BottomSheetModal>) => {
    const { selectedInviteDetails, navigation } = props;
    const snapPoints = React.useMemo(() => ['CONTENT_HEIGHT'], []);
    // const activeOffsetX = [-999, 999];

    const {
      animatedHandleHeight,
      animatedSnapPoints,
      animatedContentHeight,
      handleContentLayout,
    } = useBottomSheetDynamicSnapPoints(snapPoints);
    const backdropComponent = React.useCallback(() => <BlurBackground />, []);

    return (
      <BottomSheetModal
        ref={ref}
        index={1}
        snapPoints={animatedSnapPoints}
        handleHeight={animatedHandleHeight}
        contentHeight={animatedContentHeight}
        backdropComponent={backdropComponent}
      >
        <ActivateMfaModalView
          navigation={navigation}
          selectedInviteDetails={selectedInviteDetails}
          bottomSheetRef={ref}
          handleContentLayout={handleContentLayout}
        />
      </BottomSheetModal>
    );
  }
);
