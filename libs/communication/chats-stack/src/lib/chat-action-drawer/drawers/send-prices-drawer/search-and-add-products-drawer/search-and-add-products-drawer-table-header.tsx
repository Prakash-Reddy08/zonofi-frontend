import {
  Button,
  Grow,
  OutlinedInput,
  Popper,
  Paper,
  ClickAwayListener,
  Checkbox,
} from '@mui/material';
import { Products } from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '../../../../assets';
import { CustomSvg, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { useEffect, useContext } from 'react';
import { set } from 'lodash';
import Icon from 'react-native-easy-icon';

interface Category {
  categoryName: string;
  categoryCode: string;
  categoryId: string;
}
export interface SearchAndAddProductsDrawerTableHeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  getProductsListAPIResponseData: Products | undefined;
  setSelectedCategoryCodes: React.Dispatch<React.SetStateAction<Category[]>>;
  handleSearch: () => void;
  selectedCategoryCodes: Category[];
  filterDropDown: Category[];
}

const SearchAndProductsDrawerTableHeader = ({
  searchQuery,
  setSearchQuery,
  getProductsListAPIResponseData,
  setSelectedCategoryCodes,
  handleSearch,
  selectedCategoryCodes,
  filterDropDown,
}: SearchAndAddProductsDrawerTableHeaderProps) => {
  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLButtonElement>(null);
  const [filterpopUp, setFilterpopUp] = React.useState(false);
  const [applyFilterArray, setApplyFilterArray] = React.useState<Category[]>(
    []
  );
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const commonButtonStyle = {
    border: '1px solid #D5DAE3',
    borderRadius: 4,
    padding: '6px 8px',
    height: 35,
  };

  const handleCheckboxChange = (key: any, isChecked: boolean) => {
    setSelectedCategoryCodes((prevSelectedCodes) =>
      isChecked
        ? [...prevSelectedCodes, key]
        : prevSelectedCodes.filter(
            (code) => code?.categoryCode !== key?.categoryCode
          )
    );
  };

  const handleApply = () => {
    handleSearch();
    setOpen(false);
    setFilterpopUp(false);
    setApplyFilterArray(selectedCategoryCodes);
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

  useEffect(() => {
    if (selectedCategoryCodes.length === 0) {
      handleSearch();
    }
  }, [selectedCategoryCodes]);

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
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          startAdornment={
            <COMMS_SVGS.Search color="#BFC0C2" style={{ marginRight: 8 }} />
          }
        />

        <Button
          style={{ ...commonButtonStyle, marginLeft: 8 }}
          ref={anchorRef}
          onClick={() => setOpen((prevOpen) => !prevOpen)}
        >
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
                  <div>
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
                          setSelectedCategoryCodes([]);
                          setOpen(false);
                        }}
                      >
                        Clear Filter
                      </Button>
                    </div>
                    {filterDropDown?.map((key) => (
                      <div
                        key={key.categoryCode}
                        style={{
                          display: 'flex',
                          flexDirection: 'row',
                          alignItems: 'center',
                          marginBottom: 20,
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
                          sx={{
                            borderColor: '#BFC0C2',
                            width: 16,
                            height: 16,
                            marginRight: '8px',
                            color: '#BFC0C2',
                          }}
                        />
                        <div
                          style={{ color: '#1D1D22' }}
                          className="regular-14"
                        >
                          {key?.categoryName}
                        </div>
                      </div>
                    ))}
                    <Button
                      sx={{
                        textTransform: 'none',
                        color: 'white',
                        width: '100%',
                        borderRadius: '6px',
                        background: '#33A7E8',
                        padding: '11px',
                        '&:hover': {
                          background: '#33A7E8',
                        },
                      }}
                      onClick={handleApply}
                    >
                      Apply
                    </Button>
                  </div>
                </ClickAwayListener>
              </Paper>
            </Grow>
          )}
        </Popper>
      </div>
      {applyFilterArray?.length > 0 && (
        <div
          style={{
            display: 'flex',
            gap: 8,
            alignItems: 'center',
            fontFamily: 'Seogoe-UI-VF, sans-serif',
            fontSize: 14,
            marginTop: 16,
          }}
        >
          <p
            style={{
              fontSize: 14,
              color: '#626F86',
              fontFamily: 'Segoe-UI-SemiBold',
              margin: 0,
            }}
          >
            Category Filter
          </p>
          <div style={{ position: 'relative' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
                border: '1px solid #2C9AD9',
                padding: '8px',
                borderRadius: '4px',
                backgroundColor: '#E8F4FA',
                fontWeight: '600',
                color: '#626F86',
                gap: 8,
              }}
              onClick={() => setFilterpopUp(!filterpopUp)}
            >
              <div
                style={{
                  backgroundColor: 'rgb(107, 190, 77)',
                  width: 22,
                  height: 22,
                  fontSize: 14,
                  color: 'white',
                  borderRadius: 20,
                  textAlign: 'center',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  fontWeight: 400,
                }}
              >
                {applyFilterArray.length}
              </div>
              <p style={{ margin: 0 }}>{applyFilterArray[0]?.categoryName}</p>
              <Icon
                type="font-awesome"
                name={filterpopUp ? 'caret-up' : 'caret-down'}
                color={theme.enableEdit ? '#cfcdcc' : '#9295A5'}
                size={18}
              />
              <img
                src={SHARED_SVGS.CloseIconOutline}
                alt="price list"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedCategoryCodes([]);
                  setApplyFilterArray([]);
                  setFilterpopUp(true);
                }}
                style={{ cursor: 'pointer', width: 13, height: 13 }}
              />
            </div>

            {filterpopUp && (
              <div
                style={{
                  position: 'absolute',
                  top: '100%',
                  left: 0,
                  marginTop: 8,
                  backgroundColor: 'white',
                  borderRadius: 4,
                  zIndex: 130,
                  width: 'max-content',
                  boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
                  padding: 8,
                  border: '1px solid #ccc',
                  minWidth: '92%',
                }}
              >
                {applyFilterArray?.map((eachCategoryCode) => (
                  <div
                    key={eachCategoryCode?.categoryCode}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: 5,
                      borderBottom: '1px solid #eee',
                    }}
                  >
                    <p style={{ margin: 0, marginRight: 8 }}>
                      {eachCategoryCode?.categoryName}
                    </p>
                    <img
                      src={SHARED_SVGS.CloseIconOutline}
                      alt="remove category"
                      onClick={() => {
                        setSelectedCategoryCodes((prevSelectedCategoryCodes) =>
                          prevSelectedCategoryCodes.filter(
                            (category) =>
                              category.categoryCode !==
                              eachCategoryCode?.categoryCode
                          )
                        );
                        setApplyFilterArray((prevApplyFilterArray) =>
                          prevApplyFilterArray.filter(
                            (category) =>
                              category.categoryCode !==
                              eachCategoryCode?.categoryCode
                          )
                        );
                        handleSearch();
                      }}
                      style={{ cursor: 'pointer', width: 13, height: 13 }}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
          <div
            style={{
              color: 'rgb(107, 190, 77)',
              fontSize: 12,
              fontFamily: 'Segoe-UI-SemiBold',
            }}
            onClick={() => {
              setSelectedCategoryCodes([]);
              setApplyFilterArray([]);
              setOpen(false);
            }}
            className="add-search-add-product"
          >
            Clear Filter
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchAndProductsDrawerTableHeader;
