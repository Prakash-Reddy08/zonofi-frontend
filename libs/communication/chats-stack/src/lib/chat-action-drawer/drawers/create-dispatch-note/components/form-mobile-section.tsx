import React from 'react';
import DispatchNoteForm from './dispatch-note-form';
import MobilePreview from './mobile-preview';
import { DispatchNoteState } from '../create-dispatch-note';
import { TostMsg } from '@zonofi/shared';

interface FormMobilePreviewSectionProps {
  dispatchNoteData: DispatchNoteState;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  onChange: (key: string, val: any) => any;
  onCloseActionDrawer: () => void;
}

const FormMobilePreviewSection = (props: FormMobilePreviewSectionProps) => {
  return (
    <div className="dispatch-note-form-mobile-preview">
      <DispatchNoteForm {...props} />
      <MobilePreview dispatchNoteData={props.dispatchNoteData} />
    </div>
  );
};

export default FormMobilePreviewSection;
