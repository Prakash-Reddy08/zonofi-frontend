import React from 'react';
import Icon from 'react-native-easy-icon';
import './add-segment.scss';
export const AddSegment = () => {
  return (
    <div className="add-segment primary-font-regular">
      <Icon name="plus" type="antdesign" size={15} color="#32a7e8" /> Add
      Segment
    </div>
  );
};
