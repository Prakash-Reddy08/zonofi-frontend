import React from 'react';

interface BankDetailsHeaderDropdownProps {
  isDropdownOpen: boolean;
  dropdownItems: any[];
}

export const BankDetailsHeaderDropdown: React.FC<
  BankDetailsHeaderDropdownProps
> = ({ isDropdownOpen, dropdownItems }) => {
  return (
    isDropdownOpen && (
      <div className="bank-details-screen-header-components-right-dropdown">
        {dropdownItems.map((item) => (
          <div
            className="bank-details-screen-header-components-right-dropdown-item"
            onClick={item.onClick}
          >
            <img src={item.icon} alt="" />
            <span className="dropdown-item-text primary-font-regular">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    )
  );
};
