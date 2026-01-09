import * as React from 'react';
import { SHARED_SVGS } from '@zonofi/shared';
import { GetString } from './get-string';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import './kebab-menu.scss';
import { useNavigate } from 'react-router-dom';
import { Divider, PopoverOrigin } from '@mui/material';

export interface KebabMenuProps {
  iconProps?: React.ImgHTMLAttributes<HTMLImageElement>;
  options: {
    text?: string;
    icon?: string;
    fontColor?: string;
    size?: number;
    onClick?: () => void;
    isDivider?: boolean;
    disabled?: boolean;
    className?: string;
    nativeID?: string;
  }[];

  CamId?: string;
  payload?: any;
  styles?: React.CSSProperties;
  hovered?: boolean;
  kebabMenuCustomStyles?: Record<any, any>;
  anchorOrigin?: PopoverOrigin;
  transformOrigin?: PopoverOrigin;
  disabled?: boolean;
  triggerElement?: React.JSX.Element;
  onOpen?: () => void;
  onClose?: () => void;
}

export interface KebabMenuCampaignProps {
  iconProps?: React.ImgHTMLAttributes<HTMLImageElement>;
  options: {
    text?: string;
    icon?:
      | string
      | React.FunctionComponent<
          React.SVGProps<SVGSVGElement> & {
            title?: string;
          }
        >;
    size?: number;
    fontColor?: string;
    onClick?: (campaignId?: string, name?: string) => void;
    isDivider?: boolean;
    disabled?: boolean;
    className?: string;
    nativeID?: string;
  }[];
  optionsForNotPublished?: {
    text?: string;
    icon?:
      | string
      | React.FunctionComponent<
          React.SVGProps<SVGSVGElement> & {
            title?: string;
          }
        >;
    onClick?: ([campaignId]: string, name: string) => void;
    disabled?: boolean;
    nativeID?: string;
  }[];
  CamId?: string;
  payload?: any;
  hovered?: boolean;
  kebabMenuCustomStyles?: Record<any, any>;

  styles?: React.CSSProperties;
  anchorOrigin?: PopoverOrigin;
  transformOrigin?: PopoverOrigin;
  disabled?: boolean;
  triggerElement?: React.JSX.Element;
  onOpen?: () => void;
  onClose?: () => void;
}

export interface KebabMenuCamapaignDetailsProps {
  options: {
    text?: string;
    size?: number;
    icon?:
      | string
      | React.FunctionComponent<
          React.SVGProps<SVGSVGElement> & { title?: string }
        >;
    onClick?: ([campaignId]: string, name: string) => void;
    disabled?: boolean;
    styles?: React.CSSProperties;
    nativeID?: string;
  };
}

export const KebabMenu: React.FC<KebabMenuProps | KebabMenuCampaignProps> = ({
  options,
  CamId,
  payload,
  styles,
  hovered,
  kebabMenuCustomStyles,
  anchorOrigin,
  transformOrigin,
  disabled,
  triggerElement,
  iconProps,
  onOpen,
  onClose,
}) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [src, setSrc] = React.useState<string>(SHARED_SVGS.KebabMenu);
  const navigate = useNavigate();
  const open = Boolean(anchorEl && !disabled);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    !disabled && setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  React.useEffect(() => {
    if (!open) {
      setSrc(SHARED_SVGS.KebabMenu);
    }
  }, [open]);

  console.log(iconProps, Boolean(iconProps), 'iconProps');
  // Notify parent when open or close
  React.useEffect(() => {
    if (open) {
      // menu opened
      onOpen?.();
    } else {
      // menu closed
      onClose?.();
    }
  }, [open]);

  return (
    <div
      className={`${triggerElement ? '' : 'kebab-menu'}  ${
        open ? 'menu-open' : ''
      }`}
      onMouseEnter={() => setSrc(SHARED_SVGS.kebabMenuBlueIcon)}
      onMouseLeave={() => setSrc(SHARED_SVGS.KebabMenu)}
      style={{
        background: hovered && !disabled ? '#CEEAF9' : 'transparent',
        ...kebabMenuCustomStyles,
      }}
    >
      {triggerElement ? (
        <div onClick={handleClick}>{triggerElement}</div>
      ) : (
        <img
          alt="kebab"
          {...(iconProps ? iconProps : { width: 20, height: 20 })}
          src={open ? SHARED_SVGS.kebabMenuBlueIcon : src}
          onMouseEnter={() => setSrc(SHARED_SVGS.kebabMenuBlueIcon)}
          onMouseLeave={() => setSrc(SHARED_SVGS.KebabMenu)}
          onClick={handleClick}
          style={{ cursor: !disabled ? 'pointer' : 'not-allowed' }}
          className={`kebab-menu-icon ${open ? 'menu-open' : ''}`}
        />
      )}

      <Menu
        id="long-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        autoFocus={false}
        anchorOrigin={anchorOrigin}
        transformOrigin={transformOrigin}
        slotProps={{
          paper: {
            style: {
              marginTop: triggerElement ? 40 : 0,
              left: '780px',
              height: 'auto',
              ...(styles ? styles : {}),
            },
          },
        }}
      >
        {options.map((option, i) => {
          const isDivider = option.isDivider;
          if (isDivider) {
            return <Divider key={i} />;
          }
          return (
            <MenuItem
              sx={{
                padding: 0,
                width: '100%',
                ...(option?.disabled
                  ? {
                      backgroundColor: 'var(--text-black-grey3) !important',
                    }
                  : {
                      backgroundColor: 'transparent',
                      '&:hover': {
                        backgroundColor: '#EBF6FD',
                      },
                      '&:focus': {
                        backgroundColor: '#EBF6FD',
                      },
                    }),
              }}
              key={option.text}
              onClick={
                option?.text === 'Share'
                  ? () => {
                      if (CamId) {
                        option?.onClick!(CamId, payload);
                      }
                    }
                  : option?.disabled
                    ? () => {}
                    : () => {
                        option?.onClick!();
                        handleClose();
                      }
              }
            >
              <GetString
                className={`kebab-menu-option seller-font-regular ${
                  option?.disabled ? 'kebab-menu-option-disabled' : ''
                } ${option?.className}`}
                text={option?.text || ''}
                fontColor={option.fontColor}
                Icon={option.icon}
                size={option.size || 20}
                nativeID={option.nativeID}
              />
            </MenuItem>
          );
        })}
      </Menu>
    </div>
  );
};
