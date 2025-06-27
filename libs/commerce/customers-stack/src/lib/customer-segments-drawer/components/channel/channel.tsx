import { SVGS } from '@zonofi/commerce-design-system';
import { Avatar, CustomSvg } from '@zonofi/shared';
import React from 'react';
import './channel.scss';
import { ZoAvatar, AvatarSizeVariants } from '@zonofi/zo-components';
import { Cursor } from 'react-native-confirmation-code-field';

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
    <div
      className="channel primary-font-regular"
      style={{
        cursor: 'pointer',
        gap: '8px',
        marginTop: '4px',
        marginBottom: '4px',
      }}
      onClick={onClick}
    >
      <CustomSvg
        svg={isSelected ? SVGS.CheckedComponent : SVGS.DefaultCheckComponent}
        colors={{}}
        height={15}
        width={15}
      />
      {/* <Avatar title={name} cfa={true} profileUrl={''} size={24} /> */}
      <ZoAvatar title={name} shape="round" variant={AvatarSizeVariants.LARGE} />
      <span className="label" style={{ textTransform: 'capitalize' }}>
        {name}
      </span>
    </div>
  );
};
