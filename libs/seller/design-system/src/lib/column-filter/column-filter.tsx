import React, { useContext, useEffect, useState } from 'react';
import { ColumnKey } from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  Hoverable,
  SHARED_SVGS,
  ThemeContext,
  Tooltip,
  useOuterClick,
} from '@zonofi/shared';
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

  const wrapperRef = useOuterClick((event) => {
    if ((event.target as Element).closest('.column-filter-icon')) return;
    setOpen(!open);
    setHighlight(!open);
  });
  return (
    <div className="column-filter-wrapper">
      {/* <Tooltip title="Column Filter" arrow>
        <div
          className={`column-filter-icon`}
          style={
            highlight
              ? theme.filterButton.selected
              : theme.filterButton.unselected
          }
          onClick={() => {
            setOpen(!open);
            setHighlight(!open);
          }}
        >
          <img
            src={SHARED_SVGS.CustomColumnsNew}
            alt="columns"
            width={iconSize}
            height={iconSize}
          />
        </div>
      </Tooltip> */}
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
            onClick={() => {
              setOpen(!open);
              setHighlight(!open);
            }}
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

      {open && (
        <div
          className="column-filter-popup"
          style={{
            backgroundColor: theme.communication.sideListBackground,
            borderColor: theme.columnFilter.border,
          }}
          ref={wrapperRef}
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
      )}
    </div>
  );
};

export default ColumnFilter;
