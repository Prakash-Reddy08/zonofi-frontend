import { SHARED_SVGS } from '@zonofi/shared';
import React, { useState, useRef, useEffect } from 'react';
import './group-type-dropdown.scss';
import { GroupDetails, GroupType, GroupTypeConfig } from '../interface';
import {
  ChannelType,
  GroupSubTypeEnum,
  GroupTypeEnum,
} from '@zonofi/seller-rtk-store';

interface GroupTypeDropdownProps {
  onUpdateValue: <K extends keyof GroupDetails>(
    key: K,
    value: GroupDetails[K]
  ) => void;
  channelType: string | null;
}

const GROUP_TYPES: GroupType[] = [
  {
    title: 'Broadcast',
    description:
      'One-way group where only you send messages. Replies from customers/Team members arrive as DM in customer threads.',
    channelType: GroupTypeEnum.WAGR,
    channelSubType: GroupSubTypeEnum.BRODCAST,
    icon: SHARED_SVGS.BroadcastIcon,
  },
  {
    title: 'Internal Platform',
    description:
      'Create a group for internal discussions and collaboration, available only within the platform.',
    channelType: GroupTypeEnum.THREAD,
    channelSubType: GroupSubTypeEnum.GROUP_THREAD,
    icon: SHARED_SVGS.CoworkingIcon,
  },
];

export const GROUP_TYPE_REGISTRY: Record<string, GroupTypeConfig> = {
  BROADCAST: {
    id: 'BROADCAST',
    title: 'Broadcast',
    description:
      'One-way group where only you send messages. Replies from customers/Team members arrive as DM.',
    channelType: GroupTypeEnum.WAGR,
    channelSubType: GroupSubTypeEnum.BRODCAST,
    icon: SHARED_SVGS.BroadcastIcon,
    platform: 'internal',
  },

  INTERNAL_PLATFORM: {
    id: 'INTERNAL_PLATFORM',
    title: 'Internal Platform',
    description: 'Create a group for internal discussions within the platform.',
    channelType: GroupTypeEnum.THREAD,
    channelSubType: GroupSubTypeEnum.GROUP_THREAD,
    icon: SHARED_SVGS.CoworkingIcon,
    platform: 'internal',
  },

  // WABA: {
  //   id: 'WABA',
  //   title: 'WABA (Cloud API)',
  //   description: 'Create WhatsApp groups using your WABA number.',
  //   channelType: GroupTypeEnum.WAGR,
  //   channelSubType: GroupSubTypeEnum.CAPI,
  //   icon: SHARED_SVGS.RestApiIcon,
  //   platform: 'whatsapp',
  //   platFormHeader: 'WhatsApp',
  // },
};

export const groupTypesByPlatform = Object.values(GROUP_TYPE_REGISTRY)
  .filter((item) => item.enabled !== false)
  .reduce(
    (map, item) => {
      const key = item.platform ?? 'other';
      map[key] = map[key] || [];
      map[key].push(item);
      return map;
    },
    {} as Record<string, GroupTypeConfig[]>
  );

export const GroupTypeDropdown: React.FC<GroupTypeDropdownProps> = ({
  onUpdateValue,
  channelType,
}) => {
  const [selectedType, setSelectedType] = useState<GroupTypeConfig>({
    id: '',
    title:
      channelType === GroupTypeEnum.WAGR ? 'Broadcast' : 'Internal Platform',
    description: '',
    channelType: (channelType as GroupTypeEnum) ?? null,
    icon: '',
  });

  console.log(channelType, 'return the channelTyoe');
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const onChangeGroupType = (groupType: GroupTypeConfig) => {
    setSelectedType(groupType);
    onUpdateValue('channelType', groupType.channelType);
    onUpdateValue('channelSubType', groupType.channelSubType);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <div className="group-type-dropdown" ref={dropdownRef}>
      <span className="group-type-dropdown-title primary-font-regular">
        Group Type
        <span>*</span>
      </span>
      <div
        className={`group-type-dropdown-trigger ${
          isDropdownOpen ? 'dropdown-open' : ''
        } ${channelType ? 'disabled' : ''}`}
        onClick={(e) => setIsDropdownOpen(!isDropdownOpen)}
      >
        <span className="group-type-dropdown-trigger-text primary-font-regular">
          {selectedType?.channelType ? selectedType?.title : 'Select'}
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
        {Object.entries(groupTypesByPlatform).map(
          ([platform, items], index) => (
            <div key={platform} className="group-type-dropdown-platform">
              <span className="group-type-dropdown-platform-header primary-font-bold">
                {items[0].platFormHeader}
              </span>
              {items.map((item) => (
                <div
                  key={item.id}
                  className={`group-type-item ${
                    selectedType?.id === item.id ? 'selected' : ''
                  }`}
                  onClick={() => {
                    onChangeGroupType(item);
                  }}
                >
                  <img
                    src={item.icon}
                    alt=""
                    className="group-type-item-icon"
                  />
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
              {index < Object.entries(groupTypesByPlatform).length - 1 && (
                <div className="group-type-dropdown-platform-divider" />
              )}
            </div>
          )
        )}
      </div>
    </div>
  );
};
