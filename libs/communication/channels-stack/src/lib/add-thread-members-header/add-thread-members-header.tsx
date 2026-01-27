import { ListItemText } from '@mui/material';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  colors,
  globalStyles,
} from '@zonofi/shared';
import { useContext } from 'react';
import React from 'react';

interface AddThreadMembersHeaderProps {
  onClose: () => void;
}

const listItemIconStyle: React.CSSProperties = {
  width: 'auto',
  marginRight: 8,
  minWidth: 0,
  height: 24,
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
};

export const AddThreadMembersHeader: React.FC<AddThreadMembersHeaderProps> = ({
  onClose,
}) => {
  const { theme } = useContext(ThemeContext);
  const currentChannelData = useAppSelector(getCurrentChannel);

  const listItemTextStyle: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    ...theme.fontConfig.regular,
    color: '#1D1D22',
    fontSize: 14,
  };

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenterJcSpaceBetn,
        ...globalStyles.mB12,
      }}
    >
      <div>
        <div
          style={{
            ...theme.fontConfig.bold,
            fontSize: 20,
            color: theme.text.primary,
          }}
        >
          Start thread for following message
        </div>
        <div
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            color: colors.gray.primary,
            display: 'flex',
            flexDirection: 'row',
          }}
        >
          <ListItemText
            disableTypography={true}
            style={listItemTextStyle}
            primary={<span>{currentChannelData?.channelName}</span>}
          />
        </div>
      </div>
      <div style={{ cursor: 'pointer' }} onClick={onClose}>
        <CustomSvg
          svg={SHARED_SVGS.CloseIcon}
          colors={{ fill: theme.closeIcon }}
        />
      </div>
    </div>
  );
};
