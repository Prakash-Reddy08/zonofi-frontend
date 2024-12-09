import React from 'react';
import Icon from 'react-native-easy-icon';
import './footer.scss';
interface FooterProps {
  label: string;
  onClick: () => void;
  showIcon?: boolean;
}
export const Footer: React.FC<FooterProps> = ({
  label,
  onClick,
  showIcon = true,
}) => {
  return (
    <button className="footer-btn" onClick={onClick}>
      {label}
      {showIcon && (
        <Icon name="arrowright" type="antdesign" size={15} color="#ffffff" />
      )}
    </button>
  );
};
