import { SVGS } from '@zonofi/commerce-design-system';
import { Avatar, CustomSvg } from '@zonofi/shared';
import React from 'react';
import './channel.scss';
export const Channel = ({ id, name, isSelected, onClick }) => {
  return (
    <div className="channel primary-font-regular" onClick={onClick}>
      <CustomSvg
        svg={isSelected ? SVGS.CheckedComponent : SVGS.DefaultCheckComponent}
        colors={{}}
        height={15}
        width={15}
      />
      <Avatar title={name} cfa={true} profileUrl={''} size={24} />
      <span className="label">{name}</span>
    </div>
  );
};
