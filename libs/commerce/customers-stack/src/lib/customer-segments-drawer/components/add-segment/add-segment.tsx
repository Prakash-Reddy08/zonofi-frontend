import React, { useState } from 'react';
import Icon from 'react-native-easy-icon';
import './add-segment.scss';
interface AddSegmentProps {
  onSave: (value: string) => void;
  onCancel: () => void;
  placeHolder: string;
  isAdding: boolean;
}
export const AddSegment: React.FC<AddSegmentProps> = ({
  placeHolder,
  onCancel,
  onSave,
  isAdding,
}) => {
  console.log(isAdding, 'isAdding');
  const [text, setText] = useState('');
  return (
    <div className="add-input-container primary-font-regular">
      <Icon name="chatbubbles-outline" type="ionicon" size={15} />
      <input
        type="text"
        className="add-input"
        placeholder={placeHolder}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <div
        onClick={() => {
          if (isAdding) return;
          onSave(text);
        }}
        className={'save'}
      >
        Save
      </div>
      <div className="cancel" onClick={onCancel}>
        Cancel
      </div>
    </div>
  );
};
