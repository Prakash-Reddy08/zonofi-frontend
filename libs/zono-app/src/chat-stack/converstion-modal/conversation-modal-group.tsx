import { Ref, forwardRef } from 'react';
import { ConversationModalRef } from '../../types';
import React from 'react';
import { WarningModal } from '../../common';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

interface ConversationModalGroupProps {}

export const ConversationModalGroup = forwardRef(
  (props: ConversationModalGroupProps, ref: Ref<ConversationModalRef>) => {
    const warningRef = React.useRef<BottomSheetModal>();

    return (
      <React.Fragment>
        <WarningModal
          ref={warningRef}
          content={[{ text: 'Are you sure you want to delete this message?' }]}
          cancelButtonOnPress={() => warningRef.current?.close()}
          primaryButtonOnPress={() => {}}
        />
      </React.Fragment>
    );
  }
);
