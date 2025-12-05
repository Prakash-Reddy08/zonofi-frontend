import { Menu, MenuItem } from '@mui/material';
import { BotMessage, SignedUrlResponse } from '@zonofi/seller-rtk-store';
import { colors, SHARED_SVGS, Theme } from '@zonofi/shared';
import React from 'react';

interface InvoicesKebabMenuProps {
  options: {
    text: string;
    icon?: string;
    onClick: any;
  }[];
  individualInvoiceStatus?: string;
}

export const InvoicesKebabMenu: React.FC<InvoicesKebabMenuProps> = ({
  options,
  individualInvoiceStatus,
}) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [hovered, setHovered] = React.useState(false);
  const kebabOpen = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <div
      style={{
        width: 36,
        height: 36,
        borderRadius: 4,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        cursor: 'pointer',
        background: kebabOpen ? '#EBF6FD' : 'transparent',
        transition: '0.2s ease',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img
        src={kebabOpen ? SHARED_SVGS.kebabMenuBlueIcon : SHARED_SVGS.KebabMenu}
        alt="Invoices kebab"
        width={20}
        height={20}
        style={{ pointerEvents: 'auto' }}
        onClick={handleClick}
      />
      <Menu
        anchorEl={anchorEl}
        open={kebabOpen}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        PaperProps={{ sx: { mt: 1 } }}
      >
        {options
          .filter((item) =>
            item.text === 'Send Payment Request'
              ? individualInvoiceStatus !== 'PD' &&
                individualInvoiceStatus !== 'C'
              : true
          )
          .map((item) => (
            <MenuItem
              onClick={() => {
                item.onClick();
                individualInvoiceStatus &&
                  item.text === 'Send Payment Request' &&
                  handleClose();
              }}
              sx={{
                padding: '10px 16px',
                backgroundColor: '#fff',
                '&.Mui-focusVisible': {
                  backgroundColor: 'transparent !important',
                },
                '&.Mui-selected': {
                  backgroundColor: 'transparent',
                },
                '&.Mui-selected:hover': {
                  backgroundColor: '#EBF6FD',
                },
                '&&:hover': {
                  backgroundColor: '#EBF6FD !important',
                },
                '&:focus': {
                  backgroundColor: 'transparent',
                },
              }}
            >
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                  alignItems: 'center',
                }}
              >
                {item.icon && (
                  <img src={item.icon} alt="icon" width={20} height={20} />
                )}
                <span
                  className="primary-font-regular"
                  id="generic-table-cell-text"
                >
                  {item.text}
                </span>
              </div>
            </MenuItem>
          ))}
      </Menu>
    </div>
  );
};

type styleKeys =
  | 'accordionTitle'
  | 'accordionSubtitle'
  | 'orText'
  | 'border'
  | 'borderOpen'
  | 'reviewHeader';

const getStyles = (theme: Theme): Record<styleKeys, React.CSSProperties> => ({
  accordionTitle: {
    ...theme.fontConfig.semiBold,
    color: theme.text.primary,
    fontSize: 16,
  },
  accordionSubtitle: {
    ...theme.fontConfig.regular,
    color: colors.gray.primary,
    fontSize: 12,
    letterSpacing: -0.12,
  },
  orText: {
    ...theme.fontConfig.semiBold,
    color: theme.text.primary,
    fontSize: 14,
    textAlign: 'center',
  },
  border: {
    border: '1px solid #dfe0e0',
  },
  borderOpen: {
    border: `1px solid ${theme.secondary}`,
    boxShadow: '0px 3px 6px #00000029',
  },
  reviewHeader: {
    ...theme.fontConfig.semiBold,
    fontSize: 16,
    color: theme.text.primary,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    display: 'flex',
  },
});
