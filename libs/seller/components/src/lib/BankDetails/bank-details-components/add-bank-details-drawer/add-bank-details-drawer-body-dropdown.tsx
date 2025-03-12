import { SHARED_SVGS } from '@zonofi/shared';
import { ZoSelect } from '@zonofi/zo-components';
import React from 'react';

interface AddBankDetailsDrawerBodyDropdownProps {
  isDropdownOpen: boolean;
  onDropdownClick: () => void;
  selectedItem: string;
  setSelectedItem: React.Dispatch<React.SetStateAction<string>>;
  dropdownItems: {
    text: string;
    icon: string;
    onClick: () => void;
  }[];
}

export const AddBankDetailsDrawerBodyDropdown: React.FC<
  AddBankDetailsDrawerBodyDropdownProps
> = ({
  isDropdownOpen,
  onDropdownClick,
  selectedItem,
  setSelectedItem,
  dropdownItems,
}) => {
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
                ? SHARED_SVGS.SelectArrowDown
                : SHARED_SVGS.SelectArrowUp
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
      {/* <ZoSelect
        options={dropdownItems.map((item) => ({
          label: item?.text,
          value: item?.text,
          onClick: item?.onClick,
        }))}
        value={selectedItem}
        onSelectValue={(val: string) => setSelectedItem(val)}
        placeholder={''}
      /> */}
    </div>
  );
};
