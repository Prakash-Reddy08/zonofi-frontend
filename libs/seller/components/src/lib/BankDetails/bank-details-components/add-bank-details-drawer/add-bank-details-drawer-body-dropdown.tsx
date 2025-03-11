import { SHARED_SVGS } from '@zonofi/shared';
import React from 'react';

interface AddBankDetailsDrawerBodyDropdownProps {
  isDropdownOpen: boolean;
  onDropdownClick: () => void;
  selectedItem: string;
  dropdownItems: {
    text: string;
    icon: string;
    onClick: () => void;
  }[];
}

export const AddBankDetailsDrawerBodyDropdown: React.FC<
  AddBankDetailsDrawerBodyDropdownProps
> = ({ isDropdownOpen, onDropdownClick, selectedItem, dropdownItems }) => {
  return (
    <div className="add-bank-details-drawer-body-dropdown">
      <div className="add-bank-details-drawer-body-dropdown-heading-container">
        <span className="add-bank-details-drawer-body-dropdown-heading-container-heading primary-font-semibold">
          Account Type
        </span>
        <span className="add-bank-details-drawer-body-dropdown-heading-container-subheading primary-font-regular">
          Please choose whether to add a Bank Account or VPA
        </span>
      </div>
      <div className="add-bank-details-drawer-body-dropdown-container">
        <div
          className="add-bank-details-drawer-body-dropdown-container-trigger"
          onClick={onDropdownClick}
        >
          <span className="add-bank-details-drawer-body-dropdown-container-trigger-text primary-font-regular">
            {selectedItem}
          </span>
          <img
            src={
              !isDropdownOpen
                ? SHARED_SVGS.DropdownOpen
                : SHARED_SVGS.DropdownClose
            }
            alt=""
          />
        </div>
        {isDropdownOpen && (
          <div className="add-bank-details-drawer-body-dropdown-container-body">
            {dropdownItems.map((item) => (
              <div
                className="add-bank-details-drawer-body-dropdown-container-body-item"
                onClick={item.onClick}
              >
                <img src={item.icon} alt="" />
                <span className="primary-font-regular">{item.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
