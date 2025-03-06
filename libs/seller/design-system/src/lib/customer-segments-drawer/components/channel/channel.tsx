import { Avatar, CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import './channel.scss';

interface ChannelProps {
  id: string;
  name: string;
  isSelected: boolean;
  onClick: () => void;
}
export const Channel: React.FC<ChannelProps> = ({
  id,
  name,
  isSelected,
  onClick,
}) => {
  return (
    <div className="channel primary-font-regular" onClick={onClick}>
      <CustomSvg
        svg={
          isSelected
            ? SHARED_SVGS.CheckedComponent
            : SHARED_SVGS.DefaultCheckComponent
        }
        colors={{}}
        height={15}
        width={15}
      />
      <Avatar title={name} cfa={true} profileUrl={''} size={24} />
      <span className="label">{name}</span>
    </div>
  );
};
