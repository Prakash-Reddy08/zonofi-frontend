import React from 'react';
import DispatchNoteForm from './dispatch-note-form';
import MobilePreview from './mobile-preview';

const FormMobilePreviewSection = () => {
  return (
    <div className="dispatch-note-form-mobile-preview">
      <DispatchNoteForm />
      <MobilePreview />
    </div>
  );
};

export default FormMobilePreviewSection;
