import React from 'react';
import {
  BottomModal,
  CommonButton,
  DispatchNoteCard,
  SendInvoiceSuccessDrawer,
} from '@zonofi/seller-hub';
import { ScreenWrapper } from '../../layout';
import { getSelectedItems, useAppSelector } from '@zonofi/zono-money-store';
import './view-selected-dispatch-screen.scss';

export const ViewSelectedDispatchNoteScreen: React.FC = () => {
  const selectedDispatchNotes = useAppSelector(getSelectedItems);

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Send Dispatch Note',
        }}
      >
        <div className="view-selected-dispatch-notes">
          {selectedDispatchNotes?.map((dispatchNote) => {
            return (
              <DispatchNoteCard
                key={dispatchNote?.id}
                dispatchNoteItem={dispatchNote}
              />
            );
          })}
        </div>
      </ScreenWrapper>
      {selectedDispatchNotes.length > 0 && (
        <div className="view-selected-dispatch-notes-footer">
          <CommonButton
            text={'Send'}
            onPress={() => {}}
            loading={false}
            spinnerColor="white"
            buttonStyle="view-selected-dispatch-notes-footer--button"
            spinnerSize={20}
          />
        </div>
      )}
      <BottomModal
        children={
          <SendInvoiceSuccessDrawer
            successHeading={'Dispatch Note Sent Successfully!'}
            successDescription={`${selectedDispatchNotes?.length} Dispatch Note${
              selectedDispatchNotes?.length > 1 ? 's have' : ' has'
            } been sent successfully`}
          />
        }
        isVisible={false}
        onLeftAction={() => {}}
        showHeader={false}
        showDivider={false}
      />
    </>
  );
};
