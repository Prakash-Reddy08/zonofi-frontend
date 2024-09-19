import React from 'react';
import DispatchNoteForm from './dispatch-note-form';
import MobilePreview from './mobile-preview';
import { DispatchNoteState } from '../create-dispatch-note';

interface FormMobilePreviewSectionProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
  onCloseActionDrawer: () => void;
}

const FormMobilePreviewSection = (props: FormMobilePreviewSectionProps) => {
  const { dispatchNoteData, onChange, onCloseActionDrawer } = props;
  return (
    <div className="dispatch-note-form-mobile-preview">
      <DispatchNoteForm
        dispatchNoteData={dispatchNoteData}
        onChange={onChange}
        actionStatus={true}
        onCloseActionDrawer={onCloseActionDrawer}
      />
      <MobilePreview dispatchNoteData={dispatchNoteData} />
    </div>
  );
};

export default FormMobilePreviewSection;
