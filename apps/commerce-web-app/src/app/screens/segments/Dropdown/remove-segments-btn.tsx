import React, { useState } from 'react';
import './segments-btn.scss';
import { Button } from '@zonofi/shared';
import { RemoveSegmentsAndRouts } from './views/remove-segments-and-routs';
export const RemoveSegmentsBtn = () => {
  const [showDropdown, setShowDropdown] = useState(false);
  return (
    <div className="segments-btn">
      <Button
        variant="plain"
        text="Remove Segments"
        onPress={() => {
          setShowDropdown((prev) => !prev);
        }}
      />
      {showDropdown && <RemoveSegmentsAndRouts />}
    </div>
  );
};
