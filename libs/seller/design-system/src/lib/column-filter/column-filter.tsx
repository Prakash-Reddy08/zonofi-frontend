import React, { useContext, useEffect, useState } from 'react';
import { ColumnKey } from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  Hoverable,
  SHARED_SVGS,
  ThemeContext,
  Tooltip,
} from '@zonofi/shared';
import { Popover } from '@mui/material';
import './column-filter.scss';
import { ZoInputText } from '@zonofi/zo-components';

export interface ColumnFilterProps {
  columns: any[];
  setColumns?: (val: { key: ColumnKey; value: boolean }) => void;
  iconSize?: number;
}

export const ColumnFilter: React.FC<ColumnFilterProps> = ({
  columns,
  setColumns,
  iconSize = 24,
}) => {
  const [searchInput, setSearchInput] = useState('');
  const [initialColumns, setInitialColumns] = useState(columns);
  const [filteredItems, setFilteredItems] = useState<any[]>(columns);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [highlight, setHighlight] = useState(false);
  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);

  const handleSearchInput = (val: string) => {
    const filtered = columns.filter((item) =>
      item.name.toLowerCase().includes(val.toLowerCase())
    );
    setFilteredItems(filtered);
    setSearchInput(val);
  };

  const handleCheckBoxStatus = (itemId: ColumnKey) => {
    setColumns?.({ key: itemId, value: true });
  };

  useEffect(() => {
    const filtered = initialColumns.filter((item: any) =>
      item.name.toLowerCase().includes(searchInput.toLowerCase())
    );
    setFilteredItems(filtered);
  }, [initialColumns]);

  useEffect(() => {
    setInitialColumns(columns);
  }, [columns]);

  const handleOpenPopover = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
    setOpen(true);
    setHighlight(true);
  };

  const handleClosePopover = () => {
    setAnchorEl(null);
    setOpen(false);
    setHighlight(false);
  };
  return (
    <div className="column-filter-wrapper">
      <Hoverable>
        {(isHovered) => (
          <div
            style={{
              backgroundColor: isHovered ? '#EBF6FD' : 'transparent',
              borderRadius: 4,
              padding: 1,
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onClick={handleOpenPopover}
          >
            <Tooltip title="Column Filter" arrow>
              <div
                className="column-filter-icon"
                style={{
                  ...(highlight
                    ? theme.filterButton.selected
                    : theme.filterButton.unselected),
                }}
              >
                <CustomSvg
                  svg={SHARED_SVGS.CustomColumnsNew}
                  colors={{ fill: open || isHovered ? '#32A7E8' : '#262626' }}
                  height={20}
                  width={20}
                />
              </div>
            </Tooltip>
          </div>
        )}
      </Hoverable>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClosePopover}
        // anchorOrigin={{
        //   vertical: 'bottom',
        //   horizontal: 'left',
        // }}
        // transformOrigin={{
        //   vertical: 'top',
        //   horizontal: 'center',
        // }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        slotProps={{
          paper: {
            sx: {
              boxShadow: '0px 0px 12px 0px #00000040',
              borderRadius: '8px',
              overflow: 'hidden',
              mt: '4px',
            },
          },
        }}
      >
        <div
          className="column-filter-popup"
          style={{
            backgroundColor: theme.communication.sideListBackground,
            borderColor: theme.columnFilter.border,
          }}
        >
          <div
            className="column-filter-header"
            style={theme.fontConfig.semiBold}
          >
            CUSTOM COLUMNS
          </div>
          <ZoInputText
            placeholder="Search"
            inputFieldProps={{
              value: searchInput,
              onChange: (e) => handleSearchInput(e.target.value),
              className: 'column-filter-search',
            }}
            name="search"
            onBlur={() => {}}
          />

          <div className="column-filter-list">
            {filteredItems.length === 0 ? (
              <div className="empty-items" style={theme.fontConfig.regular}>
                No items found
              </div>
            ) : (
              filteredItems.map((item) => {
                const itemId = item.key;
                return (
                  <div
                    key={itemId}
                    className="column-filter-item"
                    onClick={() => handleCheckBoxStatus(itemId)}
                  >
                    <img
                      src={
                        item.isVisible
                          ? SHARED_SVGS.CheckBoxBlueSVG
                          : SHARED_SVGS.CheckBoxDefault
                      }
                      alt=""
                    />
                    <span className="primary-font-regular">{item.name}</span>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </Popover>
    </div>
  );
};

export default ColumnFilter;
