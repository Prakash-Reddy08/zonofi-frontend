import {
  Button,
  Grow,
  OutlinedInput,
  Popper,
  Paper,
  ClickAwayListener,
  MenuItem,
  MenuList,
  Checkbox,
} from '@mui/material';
import { COMMS_SVGS } from '../../../../assets';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import * as React from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';

export interface SearchAndAddProductsDrawerTableHeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function SearchAndProductsDrawerTableHeader(
  props: SearchAndAddProductsDrawerTableHeaderProps
) {
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLButtonElement>(null);
  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    ) {
      return;
    }

    setOpen(false);
  };

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  return (
    <div
      style={{
        backgroundColor: 'white',
        display: 'flex',
        flexDirection: 'column',
        marginBottom: 16,
      }}
    >
      <div
        className="regular-14"
        style={{ color: '#676769', marginBottom: 16 }}
      >
        Select the products and add them to price list
      </div>
      <div style={{ display: 'flex' }}>
        <OutlinedInput
          inputProps={{ className: 'regular-14' }}
          style={{
            height: 35,
            padding: 8,
            borderRadius: 4,
            borderColor: '#D5DAE3',
            width: '100%',
            color: 'rgb(9 56 66)',
          }}
          placeholder="Search and add product Title"
          value={props.searchQuery}
          onChange={(e) => props.setSearchQuery(e.target.value)}
          startAdornment={
            <COMMS_SVGS.Search color="#BFC0C2" style={{ marginRight: 8 }} />
          }
        />

        {/* <Button
          style={{
            border: '1px solid #D5DAE3',
            borderRadius: 4,
            padding: '6px 8px',
            marginLeft: 8,
            height: 35,
          }}
          ref={anchorRef}
          onClick={handleToggle}
        >
          {' '}
          <CustomSvg
            className="margin-right-8"
            colors={{ fill: '#707D92' }}
            svg={Z_SVGS.FilterNew}
          />
          <div
            className="regular-14"
            style={{ color: '#707D92', textTransform: 'none' }}
          >
            Filter
          </div>
        </Button> */}
        <Popper
          open={open}
          anchorEl={anchorRef.current}
          role={undefined}
          placement="bottom-start"
          transition
          disablePortal
          sx={{ zIndex: 9999999, width: 400 }}
        >
          {({ TransitionProps, placement }) => (
            <Grow
              {...TransitionProps}
              style={{
                transformOrigin:
                  placement === 'bottom-start' ? 'left top' : 'left bottom',
              }}
            >
              <Paper style={{ padding: 24 }}>
                <ClickAwayListener onClickAway={handleClose}>
                  <>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 20,
                      }}
                    >
                      <div className="bold-16">Filters By Category</div>
                      <Button
                        className="semi-bold-14"
                        style={{
                          color: '#32A7E8',
                          textTransform: 'none',
                          paddingBottom: 0,
                        }}
                      >
                        Clear Filter
                      </Button>
                    </div>
                    {['22', '23', '24', '25'].map((item) => {
                      return (
                        <div
                          style={{
                            display: 'flex',
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'flex-start',
                            marginBottom: 20,
                            borderWidth: '1px',
                          }}
                        >
                          <Checkbox
                            value={item}
                            onChange={(e) => {}}
                            style={{ borderColor: '#BFC0C2' }}
                            sx={{
                              borderColor: '#BFC0C2',
                              width: 16,
                              height: 16,
                              marginRight: '8px',
                              color: '#BFC0C2',
                              borderWidth: '1px',
                            }}
                          />
                          <div
                            style={{ color: '#1D1D22' }}
                            className="regular-14"
                          >
                            Rice
                          </div>
                        </div>
                      );
                    })}
                    <Button
                      className="semi-bold-16"
                      sx={{
                        textTransform: 'none',
                        color: 'white',
                        width: '100%',
                        borderRadius: '6px',
                        background: '#33A7E8',
                        padding: '11px',
                      }}
                    >
                      Apply
                    </Button>
                  </>
                </ClickAwayListener>
              </Paper>
            </Grow>
          )}
        </Popper>
      </div>
    </div>
  );
}
