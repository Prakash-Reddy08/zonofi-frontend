import React, { useEffect, useRef, useState } from 'react';
import './subtype-classification.scss';
import { GroupSubTypeEnum } from '@zonofi/seller-rtk-store';
import { SHARED_SVGS } from '@zonofi/shared';

interface SubtypeClassificationProps {
  channelSubtype: GroupSubTypeEnum | null;
  setChannelSubtype: (subtype: GroupSubTypeEnum) => void;
}

export const SubtypeClassification: React.FC<SubtypeClassificationProps> = ({
  channelSubtype,
  setChannelSubtype,
}) => {
  const options = [
    {
      icon: SHARED_SVGS.InternalGroupIcon,
      id: 'internal-communication',
      text: 'Internal',
      description: 'A group meant only for team communication',
      channelSubType: GroupSubTypeEnum.INT,
    },
    {
      icon: SHARED_SVGS.AddCustomerIcon,
      id: 'customer-communication',
      text: 'Customer',
      description: 'A group where one customer is tagged',
      channelSubType: GroupSubTypeEnum.CUST,
    },
    {
      icon: SHARED_SVGS.CampaignBlackIcon,
      id: 'marketing-communication',
      text: 'Marketing',
      description: 'Group used to send broadcasts to customers',
      channelSubType: GroupSubTypeEnum.MKTG,
    },
    {
      icon: SHARED_SVGS.UnavailableIcon,
      id: 'non-business-group',
      text: 'Non-Business',
      description: 'Group is a non-business group',
      channelSubType: GroupSubTypeEnum.NONB,
    },
  ];

  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="subtype-classification" ref={dropdownRef}>
      <span className="subtype-classification-title primary-font-regular">
        Specify the classification of this WAHA group.
      </span>
      <div
        className="subtype-classification-trigger"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
      >
        <span className="subtype-classification-trigger-text primary-font-regular">
          {channelSubtype
            ? options.find((option) => option.channelSubType === channelSubtype)
                ?.text
            : 'Select'}
        </span>
        <img
          src={SHARED_SVGS.ArrowUpNew}
          className={`dropdown-arrow ${isDropdownOpen ? 'open-arrow' : ''}`}
          alt=""
        />
      </div>
      <div
        className={`subtype-classification-body ${isDropdownOpen ? 'open' : 'closed'}`}
      >
        {options.map((option) => (
          <div
            className={`subtype-classification-option ${channelSubtype === option.channelSubType ? 'selected' : ''}`}
            onClick={() => {
              setChannelSubtype(option.channelSubType);
              setIsDropdownOpen(false);
            }}
          >
            <img
              src={option.icon}
              alt={option.text}
              className="subtype-classification-option-icon"
            />
            <div className="subtype-classification-option-text">
              <span className="subtype-classification-option-text-title primary-font-regular">
                {option.text}
              </span>
              <span className="subtype-classification-option-text-description primary-font-regular">
                {option.description}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
