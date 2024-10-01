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
import { Products } from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../../assets';
import { CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import * as React from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useEffect } from 'react';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
export interface SearchAndAddProductsDrawerTableHeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  getProductsListAPIResponseData: Products | undefined;
  setSelectedCategoryCodes: any;
  handleSearch: any;
  selectedCategoryCodes: any[];
  // handleSearch: any;
}

export default function SearchAndProductsDrawerTableHeader(
  props: SearchAndAddProductsDrawerTableHeaderProps
) {
  const { selectedCategoryCodes, setSelectedCategoryCodes, handleSearch } =
    props;
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLButtonElement>(null);
  const [filterpopUp, setFilterpopUp] = React.useState(false);

  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  const handleCheckboxChange = (key: any, isChecked: boolean) => {
    props.setSelectedCategoryCodes((prevSelectedCodes) => {
      if (isChecked) {
        return [...prevSelectedCodes, key];
      } else {
        return prevSelectedCodes.filter(
          (code) => code?.categoryCode !== key?.categoryCode
        );
      }
    });
  };

  const handlApply = () => {
    props.handleSearch();
    setOpen(false);
    setFilterpopUp(false)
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

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  useEffect(() => {
    if (props.selectedCategoryCodes.length === 0) {
      props.handleSearch();
    }
  }, [props.selectedCategoryCodes]);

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

        <Button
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
        </Button>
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
                        onClick={() => {
                          props.setSelectedCategoryCodes([]);
                          setOpen(false);
                        }}
                      >
                        Clear Filter
                      </Button>
                    </div>
                    {props.getProductsListAPIResponseData?.categoryCodes.map(
                      (key, item) => {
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
                              value={key?.categoryName}
                              checked={selectedCategoryCodes.some(
                                (selected) =>
                                  selected.categoryCode === key.categoryCode
                              )}
                              onChange={(e) =>
                                handleCheckboxChange(key, e.target.checked)
                              }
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
                              {key?.categoryName}
                            </div>
                          </div>
                        );
                      }
                    )}
                    <Button
                      sx={{
                        textTransform: 'none',
                        color: 'white',
                        width: '100%',
                        borderRadius: '6px',
                        background: '#33A7E8',
                        padding: '11px',
                        '&:hover': {
                          background: '#33A7E8', // Keep the same background color
                        },
                      }}
                      onClick={() => {
                        handlApply();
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
      <div>
        {props.selectedCategoryCodes.length > 0 && !open && (
          <div
            style={{
              position: 'relative',
              display: 'flex',
              gap: 8,
              alignItems: 'center',
              fontFamily: 'Segoe UI, sans-serif',
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: '#626F86',
                fontFamily: 'Segoe-UI-SemiBold',
              }}
            >
              Category Filter
            </p>
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  cursor: 'pointer',
                  border: '1px solid #2C9AD9',
                  padding: '8px',
                  borderRadius: '4px',
                  backgroundColor: '#E8F4FA',
                  fontFamily: 'Segoe UI, sans-serif',
                  fontWeight: '600',
                  color: '#626F86',
                  fontSize: 14,
                }}
                onClick={() => setFilterpopUp(!filterpopUp)}
              >
                <p style={{ margin: '0', marginRight: '8px' }}>
                  {selectedCategoryCodes[0]?.categoryName}
                </p>
                <img
                  src={SHARED_SVGS.CloseIconOutline}
                  alt="price list"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCategoryCodes([]);
                  }}
                  style={{ cursor: 'pointer', width: '16px', height: '16px' }}
                />
              </div>
              {filterpopUp && (
                <div
                  style={{
                    position: 'absolute',
                    left: '0',
                    backgroundColor: 'white',
                    borderRadius: '4px',
                    zIndex: 130,
                    marginLeft:13,
                    width: 'max-content',
                  }}
                >
                  {selectedCategoryCodes?.map((eachCategoryCode) => (
                    <div
                      key={eachCategoryCode.categoryCode}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent:'space-between',
                        boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
                        border: '2px solid #ccc',
                        borderRadius:5,
                        paddingRight:5,
                        paddingLeft:5
    
                      }}
                    >
                      <p style={{ margin: '0', marginRight: '8px' }}>
                        {eachCategoryCode?.categoryName}
                      </p>
                      <img
                        src={SHARED_SVGS.CloseIconOutline}
                        alt="remove category"
                        onClick={() => {
                          setSelectedCategoryCodes(
                            (prevSelectedCategoryCodes) =>
                              prevSelectedCategoryCodes.filter(
                                (category) =>
                                  category.categoryName !==
                                  eachCategoryCode?.categoryName
                              )
                          );
                          handleSearch();
                        }}
                        style={{
                          cursor: 'pointer',
                          width: '16px',
                          height: '16px',
                        }}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
