import React, { useState } from 'react';
import './member-roles-dropdown.scss';
import { useOuterClick } from '@zonofi/communication-chats-stack';
import Icon from 'react-native-easy-icon';
import { TeamMember } from '@zonofi/seller-rtk-store';

export interface DropdownOption {
  label: TeamMember['role'];
  value: TeamMember['role'];
}
export interface MemberRolesDropdownProps {
  options: DropdownOption[];
  selectedOption?: DropdownOption;
  onChange: (option: DropdownOption) => void;
  disabled?: boolean;
}

export const MemberRolesDropdown: React.FC<MemberRolesDropdownProps> = ({
  options,
  selectedOption,
  onChange,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdown = () => {
    if (disabled) return;
    setIsOpen(!isOpen);
  };

  const handleOptionClick = (option: DropdownOption) => {
    onChange(option);
    setIsOpen(false);
  };

  const dropdownRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.dropdown')) return;
    setIsOpen(false);
  });

  return (
    <div ref={dropdownRef} className={`dropdown ${isOpen ? 'open' : ''}`}>
      <div
        className={`dropdown-header ${
          !selectedOption?.label ? 'disable' : ''
        } primary-font-semibold`}
        onClick={toggleDropdown}
      >
        {selectedOption?.label?.toLocaleLowerCase() || 'N/A'}
        <i className={`dropdown-arrow ${isOpen ? 'open' : ''}`}>
          <Icon
            type="feather"
            name="chevron-down"
            color={!selectedOption?.label ? '#8C8C8C' : '#32A7E8'}
            size={20}
          />
        </i>
      </div>
      {isOpen && !disabled && (
        <div className="dropdown-menu">
          {options.map((option) => (
            <div
              key={option.value}
              className={`dropdown-item primary-font-semibold ${
                selectedOption?.value === option.value ? 'selected' : ''
              }`}
              onClick={() => handleOptionClick(option)}
            >
              {option.label?.toLocaleLowerCase()}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
