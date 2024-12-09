import React from 'react';
import Icon from 'react-native-easy-icon';

interface FooterProps {
  label: string;
  onClick: () => void;
}
export const Footer: React.FC<FooterProps> = ({ label, onClick }) => {
  return (
    <div className="footer">
      <button className="footer-btn" onClick={onClick}>
        {label}
        <Icon name="arrowright" type="antdesign" size={15} />
      </button>
    </div>
  );
};
