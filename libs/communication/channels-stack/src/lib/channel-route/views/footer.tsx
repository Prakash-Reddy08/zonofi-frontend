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
  disablePrimaryBtn?: boolean;
}
export const Footer: React.FC<FooterProps> = ({
  label,
  onClick,
  showIcon = true,
  selectedCustomerIds,
  selectedMemberIds,
  showText,
  disablePrimaryBtn = false,
}) => {
  const selectedCustomers = selectedCustomerIds.length;
  const selectedMembers = selectedMemberIds.length;

  return (
    <>
      {showText && (
        <div className="footer-left primary-font-regular">
          <div>
            <span className="primary-font-semibold">Selected: </span>
            {selectedCustomers > 0 && selectedCustomers + ' Customers'}
            {selectedMembers > 0 &&
              (selectedCustomers > 0 ? ', ' : ' ') +
                selectedMembers +
                ' Members'}
          </div>
          <div className="primary-font-regular footer-left-clear-selection">
            Clear Selection
          </div>
        </div>
      )}
      <button
        className={`footer-btn ${
          disablePrimaryBtn ? 'footer-btn-disable' : ''
        }`}
        onClick={() => {
          if (disablePrimaryBtn) return;
          onClick();
        }}
      >
        {label}
        {showIcon && (
          <Icon
            name="arrowright"
            type="antdesign"
            size={15}
            color={disablePrimaryBtn ? '#454545' : '#ffffff'}
          />
        )}
      </button>
    </>
  );
};
