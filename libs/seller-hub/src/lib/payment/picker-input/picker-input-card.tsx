import React from 'react';

interface PickerInputCardProps {
  galleryInputRef: React.RefObject<HTMLInputElement>;
  cameraInputRef: React.RefObject<HTMLInputElement>;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  accept?: string;
  multiple?: boolean;
}

export const PickerInputCard: React.FC<PickerInputCardProps> = ({
  galleryInputRef,
  cameraInputRef,
  onChange,
  accept = 'image/*',
  multiple = false,
}) => {
  return (
    <>
      {/* Hidden input for gallery */}
      <input
        type="file"
        accept={accept}
        multiple={multiple}
        ref={galleryInputRef}
        style={{ display: 'none' }}
        onChange={onChange}
      />

      {/* Hidden input for camera */}
      <input
        type="file"
        accept={accept}
        capture="environment"
        ref={cameraInputRef}
        style={{ display: 'none' }}
        onChange={onChange}
      />
    </>
  );
};
