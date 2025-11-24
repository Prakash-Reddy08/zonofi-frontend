import * as React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';

import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import './CustomerKekbabMenu.scss';
import { useNavigate } from 'react-router-dom';
import { GetString } from '@zonofi/zo-components';
import { height } from '@mui/system';

export interface KebabMenuProps {
  options: {
    text: string;
    icon?: string;
    onClick: () => void;
  }[];
  CamId?: string;
  item?: any;
  width?: string;
  height?: string;
}

export interface KebabMenuCampaignProps {
  options: {
    text: string;
    icon?: string;
    onClick: ([campaignId]: string, name: string) => void;
  }[];
  CamId?: string;
  item: any;
  width?: string;
  height?: any;
}

export interface KebabMenuCamapaignDetailsProps {
  options: {
    text: string;
    icon?: string;
    onClick: ([campaignId]: string, name: string) => void;
  };
}

export const CustomerKebabMenu: React.FC<
  KebabMenuProps | KebabMenuCampaignProps
> = ({ options, CamId, item, width, height }) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const navigate = useNavigate();
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleShare = () => {};

  return (
    <div>
      <img
        alt="kebab"
        src={SHARED_SVGS.KebabMenu}
        onClick={handleClick}
        width={'20px'}
        height={'20px'}
      />
      <Menu
        id="long-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        slotProps={{
          paper: {
            style: {
              width: width ? width : '200px',
              left: '780px',
              height: height ? height : '120px',
            },
          },
        }}
      >
        {options.map((option) => (
          <MenuItem
            sx={{
              padding: 0,
              width: '100%',
              backgroundColor: 'transparent',
              '&:hover': {
                backgroundColor: 'transparent',
              },
            }}
            key={option.text}
            onClick={() => option?.onClick(item)}
          >
            <GetString
              className="customer-kebab-menu-option"
              text={option.text}
              Icon={option.icon}
              fontColor={option.text === 'Remove Customer' ? 'red' : 'black'}
            />
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
};
