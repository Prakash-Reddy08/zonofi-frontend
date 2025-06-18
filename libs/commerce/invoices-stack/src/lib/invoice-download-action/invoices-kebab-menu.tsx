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
  const kebabOpen = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  return (
    <div>
      <img
        src={SHARED_SVGS.KebabMenu}
        alt="Invoices kebab"
        onClick={handleClick}
        width={20}
        height={20}
      />
      <Menu anchorEl={anchorEl} open={kebabOpen} onClose={handleClose}>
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
            >
              <div
                style={{
                  display: 'flex',
                  gap: '8px',
                }}
              >
                {item.icon && (
                  <img src={item.icon} alt="icon" width={20} height={20} />
                )}
                <span>{item.text}</span>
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
