import { Avatar, SHARED_SVGS } from '@zonofi/shared';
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
      <img
        src={
          isSelected
            ? SHARED_SVGS.CheckBoxZonoBlue
            : SHARED_SVGS.CheckBoxDefault
        }
        className={`channel-checkbox ${disabled ? 'disabled' : ''}`}
        height={15}
        width={15}
        alt=""
      />
      <Avatar title={name} cfa={true} profileUrl={''} size={24} />
      <span className="label">{name}</span>
    </div>
  );
};
