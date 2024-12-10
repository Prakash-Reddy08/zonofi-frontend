import React from 'react';
import Icon from 'react-native-easy-icon';
import './footer.scss';
interface FooterProps {
  label: string;
  onClick: () => void;
  showIcon?: boolean;
  selectedCustomerIds: string[];
  selectedMemberIds: string[];
  showText: boolean;
}
export const Footer: React.FC<FooterProps> = ({
  label,
  onClick,
  showIcon = true,
  selectedCustomerIds,
  selectedMemberIds,
  showText,
}) => {
  const selectedCustomers = selectedCustomerIds.length;
  const selectedMembers = selectedMemberIds.length;

  return (
    <>
      {showText && (
        <div className="footer-left-text primary-font-regular">
          <span className="primary-font-semibold">Selected: </span>
          {selectedCustomers > 0 && selectedCustomers + ' Customers'}
          {selectedMembers > 0 &&
            (selectedCustomers > 0 ? ', ' : ' ') + selectedMembers + ' Members'}
        </div>
      )}
      <button className="footer-btn" onClick={onClick}>
        {label}
        {showIcon && (
          <Icon name="arrowright" type="antdesign" size={15} color="#ffffff" />
        )}
      </button>
    </>
  );
};
