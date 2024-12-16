import React from 'react';
import './segments-drawer.scss';
import { AssignSegmentsAndRouts } from './views/assign-segments-and-routs';
import { DrawerWrapper } from '@zonofi/commerce-common';
import { RemoveSegmentsAndRouts } from './views/remove-segments-and-routs';
import Icon from 'react-native-easy-icon';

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
      <div className="segment-header primary-font-semibold">
        Select Segment to {type === 'assign' ? ' Assign' : ' Remove'}
        <Icon type="antdesign" name="close" size={16} onPress={onClose} />
      </div>
      {type === 'assign' ? (
        <AssignSegmentsAndRouts />
      ) : (
        <RemoveSegmentsAndRouts />
      )}
    </DrawerWrapper>
  );
};
