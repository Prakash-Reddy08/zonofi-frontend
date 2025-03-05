// import { SVGS } from '@zonofi/commerce-design-system';
// import { Avatar, CustomSvg } from '@zonofi/shared';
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
      {/* <CustomSvg
        svg={isSelected ? SVGS.CheckedComponent : SVGS.DefaultCheckComponent}
        colors={{}}
        height={15}
        width={15}
      /> */}
      {/* <Avatar title={name} cfa={true} profileUrl={''} size={24} /> */}
      <span className="label">{name}</span>
    </div>
  );
};
