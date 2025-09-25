import { SVGS } from '@zonofi/commerce-design-system';
import { Avatar, CustomSvg } from '@zonofi/shared';
import React from 'react';
import './channel.scss';
import { Radio } from '@mui/material';

interface ChannelProps {
  id: string;
  name: string;
  isSelected: boolean;
  onClick: () => void;
  disabled?: boolean;
  isSingleSelection?: boolean;
}
export const Channel: React.FC<ChannelProps> = ({
  id,
  name,
  isSelected,
  onClick,
  disabled = false,
  isSingleSelection = false,
}) => {
  console.log('isSingleSelection', isSingleSelection);
  return (
    <div
      className={`channel ${disabled ? 'disabled' : ''} primary-font-regular`}
      onClick={() => {
        !disabled && onClick();
      }}
    >
      {isSingleSelection ? (
        <Radio
          checked={isSelected}
          size="small"
          value={name}
          onChange={() => {}}
          style={{
            padding: '0px',
            color: `${isSelected ? '#32A7E8' : '#758195'}`,
          }}
        />
      ) : (
        <CustomSvg
          svg={isSelected ? SVGS.CheckedComponent : SVGS.DefaultCheckComponent}
          colors={{}}
          className={`channel-checkbox ${disabled ? 'disabled' : ''}`}
          height={15}
          width={15}
        />
      )}

      <Avatar title={name} cfa={true} profileUrl={''} size={24} />
      <span className="label">{name}</span>
    </div>
  );
};
