import React, { CSSProperties } from 'react';
import './custom-radio.scss';

interface CustomRadioProps {
  checked: boolean;
  customRadioStyles?: {
    outerBodyStyle?: CSSProperties;
    innerBodyStyle?: CSSProperties;
  };
  onSelect?: () => void;
}
export const CustomRadio: React.FC<CustomRadioProps> = ({
  checked,
  customRadioStyles = { outerBodyStyle: {}, innerBodyStyle: {} },
  onSelect = () => {},
}) => {
  return (
    <div
      className="custom-radio"
      style={customRadioStyles.outerBodyStyle}
      onClick={onSelect}
    >
      {checked && (
        <div
          className="custom-radio-selected"
          style={customRadioStyles.innerBodyStyle}
        />
      )}
    </div>
  );
};
