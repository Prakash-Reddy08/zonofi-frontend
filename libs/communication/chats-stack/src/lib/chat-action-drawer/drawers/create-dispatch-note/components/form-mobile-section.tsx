import React from 'react';
import DispatchNoteForm from './dispatch-note-form';
import MobilePreview from './mobile-preview';
import { DispatchNoteState } from '../create-dispatch-note';

interface FormMobilePreviewSectionProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
}

const FormMobilePreviewSection = (props: FormMobilePreviewSectionProps) => {
  const { dispatchNoteData, onChange } = props;
  return (
    <div className="dispatch-note-form-mobile-preview">
      <DispatchNoteForm
        dispatchNoteData={dispatchNoteData}
        onChange={onChange}
        actionStatus={true}
      />
      <MobilePreview dispatchNoteData={dispatchNoteData}/>
    </div>
  );
};

export default FormMobilePreviewSection;
