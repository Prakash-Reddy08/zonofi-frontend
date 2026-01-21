import React, { useState, useEffect } from 'react';
import './group-member.scss';
import { SHARED_SVGS } from '@zonofi/shared';
import { Avatar, loadImageBlob } from '@zonofi/chats-web';
import { splitPhoneNumber } from '@zonofi/common';
import { Menu, MenuItem } from '@mui/material';
import { MemberChip } from '../member-chip';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';

type UserType = 'customer' | 'member' | 'sales' | 'cfa' | 'guest' | 'contact';

interface MenuOption {
  title: string;
  titleColor?: string;
  icon?: string;
  onClick?: (
    id?: string | undefined,
    displayName?: string | undefined,
    phoneNumber?: string | undefined
  ) => void;
  showFor: string[];
}

interface GroupMemberProps {
  id: string;
  name: string;
  phone: string;
  userType: UserType;
  url?: string;
  menuOptions: MenuOption[];
  noBorder?: boolean;
}

export const GroupMember: React.FC<GroupMemberProps> = ({
  id,
  name,
  phone,
  userType,
  url,
  menuOptions,
  noBorder,
}) => {
  const phoneObject = splitPhoneNumber(phone);

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const [cachedImageUrl, setCachedImageUrl] = useState<string | undefined>(url);

  // Load and cache the image using id as the cache key
  useEffect(() => {
    if (!url) {
      setCachedImageUrl(undefined);
      return;
    }

    let isMounted = true;

    const loadCachedImage = async () => {
      try {
        const blobUrl = await loadImageBlob(id, url);
        if (isMounted && blobUrl) {
          setCachedImageUrl(blobUrl);
        }
      } catch (error) {
        console.error('Failed to load cached image:', error);
        // Fallback to original URL on error
        if (isMounted) {
          setCachedImageUrl(url);
        }
      }
    };

    loadCachedImage();

    return () => {
      isMounted = false;
    };
  }, [id, url]);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className={`group-member ${noBorder ? 'no-border' : ''}`}>
      <div className="group-member-info">
        {/* <Avatar size="small" imgUrl={cachedImageUrl} title={name} id={id} /> */}
        <ZoAvatar
          title={name}
          source={cachedImageUrl}
          shape="round"
          variant={AvatarSizeVariants.LARGE}
        />

        <div className="group-member-info-details">
          <div className="group-member-info-details-name">
            <span className="group-name primary-font-regular">{name}</span>

            <MemberChip memberType={userType} />
          </div>

          {phone && (
            <span className="group-member-info-details-mobile primary-font-regular">
              {`${phoneObject.dialCode} ${phoneObject.phone}`}
            </span>
          )}
        </div>
      </div>

      {menuOptions?.length > 0 && (
        <img
          src={SHARED_SVGS.DotmenuIcon}
          alt="options-icon"
          className={`group-member-options ${open ? 'active' : ''}`}
          onClick={handleMenuOpen}
        />
      )}

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleMenuClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        MenuListProps={{
          autoFocusItem: false,
        }}
        PaperProps={{
          style: { minWidth: 180, marginTop: 4 },
        }}
      >
        {menuOptions.map((option) => (
          <MenuItem
            key={option.title}
            onClick={() => {
              handleMenuClose();
              option.onClick?.(id, name, phone);
            }}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '8px 16px',
              color: option.titleColor || 'inherit',

              '&:hover': {
                backgroundColor: '#EBF6FD',
              },
            }}
            className="primary-font-regular"
          >
            {option.icon && (
              <img
                src={option.icon}
                alt={`${option.title}-icon`}
                style={{ width: 20, height: 20 }}
              />
            )}
            {option.title}
          </MenuItem>
        ))}
      </Menu>
    </div>
  );
};
