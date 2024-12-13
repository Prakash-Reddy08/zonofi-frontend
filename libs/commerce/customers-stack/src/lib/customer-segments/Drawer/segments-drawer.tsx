import { Button } from '@zonofi/seller-design-system';
import React, { useState } from 'react';
import SegmentsAndRoutsDropdown from './components/segments-and-routs';
import './segments-btn.scss';
import { AssignSegmentsAndRouts } from './views/assign-segments-and-routs';
import { DrawerWrapper } from '@zonofi/commerce-common';
import { RemoveSegmentsAndRouts } from './views/remove-segments-and-routs';

export interface ISegmentDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'assign' | 'remove';
}
export const SegmentDrawer: React.FC<ISegmentDrawerProps> = ({
  isOpen,
  onClose,
  type,
}) => {
  return (
    <DrawerWrapper open={isOpen} onClose={onClose} width={'40%'}>
      {type === 'assign' ? (
        <AssignSegmentsAndRouts />
      ) : (
        <RemoveSegmentsAndRouts />
      )}
    </DrawerWrapper>
  );
};
