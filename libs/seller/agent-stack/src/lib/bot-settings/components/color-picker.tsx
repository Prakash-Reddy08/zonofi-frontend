import React, { useState } from 'react';
import { ChromePicker, ColorResult } from 'react-color';
import './color-picker.scss';

interface ColorPickerProps {
  color: string;
  onChangeComplete: (color: ColorResult) => void;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({
  color,
  onChangeComplete,
}) => {
  return (
    <div className="color-picker-container">
      <div className="picker-box">
        <ChromePicker color={color} onChangeComplete={onChangeComplete} />
      </div>
    </div>
  );
};
