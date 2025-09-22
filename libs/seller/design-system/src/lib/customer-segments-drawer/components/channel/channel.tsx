import { SVGS } from '@zonofi/commerce-design-system';
import { Avatar, CustomSvg } from '@zonofi/shared';
import React from 'react';
import './channel.scss';

interface ChannelProps {
  id: string;
  name: string;
  isSelected: boolean;
  onClick: () => void;
  disabled?: boolean;
}
export const Channel: React.FC<ChannelProps> = ({
  id,
  name,
  isSelected,
  onClick,
  disabled = false,
}) => {
  return (
    <div
      className={`channel ${disabled ? 'disabled' : ''} primary-font-regular`}
      onClick={() => {
        !disabled && onClick();
      }}
    >
      <CustomSvg
        svg={isSelected ? SVGS.CheckedComponent : SVGS.DefaultCheckComponent}
        colors={{}}
        className={`channel-checkbox ${disabled ? 'disabled' : ''}`}
        height={15}
        width={15}
      />
      <Avatar title={name} cfa={true} profileUrl={''} size={24} />
      <span className="label">{name}</span>
    </div>
  );
};
