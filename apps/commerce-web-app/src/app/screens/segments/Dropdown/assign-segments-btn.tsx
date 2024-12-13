import { Button } from '@zonofi/seller-design-system';
import React, { useState } from 'react';
import SegmentsAndRoutsDropdown from './components/segments-and-routs';
import './segments-btn.scss';
import { AssignSegmentsAndRouts } from './views/assign-segments-and-routs';

export default function AssignSegmentsBtn() {
  const [showDropdown, setShowDropdown] = useState(false);
  return (
    <div className="segments-btn">
      <Button
        variant="plain"
        text="Assign Segments"
        onPress={() => {
          setShowDropdown((prev) => !prev);
        }}
      />
      {showDropdown && <AssignSegmentsAndRouts />}
    </div>
  );
}
