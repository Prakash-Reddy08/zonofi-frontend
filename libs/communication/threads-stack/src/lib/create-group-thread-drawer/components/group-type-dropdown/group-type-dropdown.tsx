import { SHARED_SVGS } from '@zonofi/shared';
import React, { useState } from 'react';
import './group-type-dropdown.scss';
import { GroupDetails, GroupType } from '../interface';
import { GroupTypeEnum } from '@zonofi/seller-rtk-store';

interface GroupTypeDropdownProps {
  onUpdateValue: <K extends keyof GroupDetails>(
    key: K,
    value: GroupDetails[K]
  ) => void;
}

const GROUP_TYPES: GroupType[] = [
  {
    title: 'Broadcast',
    description:
      'One-way group where only you send messages. Replies from customers/Team members arrive as DM in customer threads.',
    groupType: GroupTypeEnum.BRODCAST,
    icon: SHARED_SVGS.BroadcastIcon,
  },
  {
    title: 'Internal Platform',
    description:
      'Create a group for internal discussions and collaboration, available only within the platform.',
    groupType: GroupTypeEnum.GROUP_THREAD,
    icon: SHARED_SVGS.CoworkingIcon,
  },
];

export const GroupTypeDropdown: React.FC<GroupTypeDropdownProps> = ({
  onUpdateValue,
}) => {
  const [selectedType, setSelectedType] = useState<GroupType>({
    title: '',
    description: '',
    groupType: null,
    icon: '',
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);

  const onChangeGroupType = (groupType: GroupType) => {
    setSelectedType(groupType);
    onUpdateValue('grouptype', groupType.groupType);
    setIsDropdownOpen(false);
  };

  return (
    <div className="group-type-dropdown">
      <span className="group-type-dropdown-title primary-font-regular">
        Group Type
        <span>*</span>
      </span>
      <div
        className={`group-type-dropdown-trigger ${
          isDropdownOpen ? 'dropdown-open' : ''
        }`}
        onClick={(e) => setIsDropdownOpen(!isDropdownOpen)}
      >
        <span className="group-type-dropdown-trigger-text primary-font-regular">
          {selectedType?.groupType ? selectedType?.title : 'Select'}
        </span>
        <img
          src={SHARED_SVGS.ArrowUpNew}
          className={`dropdown-arrow ${isDropdownOpen ? 'open-arrow' : ''}`}
          alt=""
        />
      </div>
      <div
        className={`group-type-dropdown-body ${
          isDropdownOpen ? 'open' : 'closed'
        }`}
      >
        {GROUP_TYPES.map((item) => (
          <div
            className={`group-type-item ${
              selectedType?.groupType === item.groupType ? 'selected' : ''
            }`}
            onClick={() => {
              onChangeGroupType(item);
            }}
          >
            <img src={item.icon} alt="" className="group-type-item-icon" />
            <div className="group-type-item-text">
              <span className="group-type-item-text-title primary-font-regular">
                {item.title}
              </span>
              <span className="group-type-item-text-description primary-font-regular">
                {item.description}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
