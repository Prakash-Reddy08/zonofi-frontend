import React from 'react';
import Icon from 'react-native-easy-icon';
import './footer.scss';
import { ZoButton } from '@zonofi/zo-components';
interface FooterProps {
  label: string;
  onClick: () => void;
  showIcon?: boolean;
  selectedCustomerIds: string[];
  selectedMemberIds: string[];
  showText: boolean;
  disablePrimaryBtn?: boolean;
  isLoading: boolean;
  clearAction: () => void;
}
export const Footer: React.FC<FooterProps> = ({
  label,
  onClick,
  showIcon = true,
  selectedCustomerIds,
  selectedMemberIds,
  showText,
  disablePrimaryBtn = false,
  isLoading = false,
  clearAction,
}) => {
  const selectedCustomers = selectedCustomerIds.length;
  const selectedMembers = selectedMemberIds.length;

  return (
    <>
      {showText && (
        <div className="footer-left primary-font-regular">
          <div className='selectCount'>
            <span className="primary-font-semibold">Selected: </span>
            {selectedCustomers > 0 && selectedCustomers + ' Customers'}
            {selectedMembers > 0 &&
              (selectedCustomers > 0 ? ', ' : ' ') +
              selectedMembers +
              ' Members'}
          </div>
          <div
            className="primary-font-regular footer-left-clear-selection"
            onClick={clearAction}
          >
            Clear Selection
          </div>
        </div>
      )}
      <ZoButton
        endIcon={
          showIcon && (
            <Icon
              name="arrowright"
              type="antdesign"
              size={15}
              color={disablePrimaryBtn ? '#454545' : '#ffffff'}
            />
          )
        }
        isLoading={isLoading}
        label={isLoading || label}
        onClick={() => {
          if (disablePrimaryBtn) return;
          onClick();
        }}
        disabled={disablePrimaryBtn}
        className={`footer-btn primary-font-regular ${disablePrimaryBtn ? 'footer-btn-disable' : ''
          }`}
      />
    </>
  );
};
