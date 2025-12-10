import { ChatActionItems } from '@zonofi/chats-common';
import React from 'react';
import {
  Button,
  MenuItem,
  Popper,
  MenuList,
  ClickAwayListener,
  Paper,
  Grow,
} from '@mui/material';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { theme } from '@zonofi/common';

interface ActionsOptionsPopoverProps {
  actions: ChatActionItems[];
}

export const ActionsOptionsPopover: React.FC<ActionsOptionsPopoverProps> = ({
  actions,
}) => {
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    ) {
      return;
    }
    setOpen(false);
  };

  const handleListKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <div>
      <Button
        ref={anchorRef}
        onClick={handleToggle}
        sx={
          open
            ? {
                '&.MuiButton-root:hover': {
                  background: '#DCF0FB 0% 0% no-repeat padding-box',
                },
                background: '#DCF0FB 0% 0% no-repeat padding-box',
                padding: '0px 0px',

                minWidth: '32px',
              }
            : {
                '&.MuiButton-root:hover': {
                  background: '#DCF0FB 0% 0% no-repeat padding-box',
                },
                padding: '0px 0px',
                minWidth: '32px',
              }
        }
        style={{
          minWidth: 'unset',
          padding: '4px 8px',
          border: '1px solid #32A7E8',
          borderRadius: 4,
          color: '#000000',
          textTransform: 'none',
          fontSize: 10,
          height: 32,
        }}
      >
        <CustomSvg
          svg={SHARED_SVGS.KebabMenuIcon2}
          height={20}
          width={20}
          colors={{
            fill: '#32A7E8',
          }}
        />
      </Button>
      <Popper
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        placement="bottom-start"
        transition
        disablePortal
        sx={{ zIndex: 9999999 }}
      >
        {({ TransitionProps, placement }) => (
          <Grow
            {...TransitionProps}
            style={{
              transformOrigin:
                placement === 'bottom-start' ? 'left top' : 'left bottom',
            }}
          >
            <Paper>
              <ClickAwayListener onClickAway={handleClose}>
                <MenuList
                  autoFocusItem={open}
                  id="composition-menu"
                  aria-labelledby="composition-button"
                  onKeyDown={handleListKeyDown}
                >
                  {actions.length > 0 &&
                    actions.map(({ title, onPress }) => (
                      <MenuItem
                        onClick={(e) => {
                          if (onPress) onPress();
                          handleClose(e);
                        }}
                        className="comms-font-size-regular"
                        sx={{
                          '&.MuiMenuItem-root:hover': {
                            background: '#DCF0FB 0% 0% no-repeat padding-box',
                          },
                          ...theme.fontConfig.regular,
                        }}
                      >
                        {title}
                      </MenuItem>
                    ))}
                </MenuList>
              </ClickAwayListener>
            </Paper>
          </Grow>
        )}
      </Popper>
    </div>
  );
};
