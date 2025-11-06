import React, { useContext, useEffect, useRef, useState } from 'react';
import Popup from 'reactjs-popup';
import { DropDownOptions } from '../types';
import { ThemeContext } from '../contexts/ThemeContext';
import { SHARED_SVGS } from '../assets';
import { Tooltip } from '../tool-tip/tool-tip';

export interface PaginationDropDownProps {
  onSelect?: (value: string) => void;
  optionList: DropDownOptions[];
  initialValue?: DropDownOptions[];
  totalRecords: number;
}

export const PaginationDropDown: React.FC<PaginationDropDownProps> = ({
  onSelect,
  optionList,
  initialValue,
  totalRecords,
}) => {
  const DropdownButton = useRef<HTMLDivElement>(null);
  const [focus, setFocus] = useState(false);
  const [value, setValue] = useState<DropDownOptions[]>([]);
  const [selectedItem, setSelectedItem] = useState<string[]>([]);
  const [options, setOptions] = useState(optionList);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  useEffect(() => {
    if (initialValue) {
      setValue(initialValue);
      setSelectedItem(initialValue.map((x) => x?.id));
      setOptions(optionList);
    }
  }, [initialValue, optionList]);

  const onItemPress = (id: string) => {
    setSelectedItem([id]);
    if (onSelect) {
      onSelect(id);
    }
    setFocus(false);
  };

  useEffect(() => {
    setValue(options.filter((x) => selectedItem.includes(x.id)));
  }, [selectedItem, options]);

  const renderDropdown = () => (
    <div
      style={{
        borderRadius: 6,
        boxShadow: '0 3px 8px rgba(0,0,0,0.15)',
        background: theme.dropDown.background,
        padding: '4px 0',
      }}
    >
      {/* {options.map((item) => (
        <div
          key={item.id}
          onClick={() => onItemPress(item.id)}
          style={{
            padding: '6px 16px',
            color: theme.text.primary,
            fontFamily: theme.fontConfig.regular.fontFamily,
            cursor: 'pointer',
          }}
          id="custom-header-pagination"
        >
          {item.mainText}
        </div>
      ))} */}
      {options.map((item) => {
        const [isHovered, setIsHovered] = useState(false);
        return (
          <div
            key={item.id}
            onClick={() => onItemPress(item.id)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            style={{
              padding: '6px 30px 6px 10px',
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
              cursor: 'pointer',
              backgroundColor: isHovered ? '#EBF6FD' : 'transparent',
              transition: 'background-color 0.2s ease',
            }}
            id="custom-header-pagination"
          >
            {item.mainText}
          </div>
        );
      })}
    </div>
  );

  return (
    <Popup
      trigger={(open) => (
        <div
          ref={DropdownButton}
          style={{
            borderRadius: 5,
            alignItems: 'center',
            display: 'flex',
            flexDirection: 'row',
            padding: '5px 8px',
            gap: 8,
            justifyContent: 'space-between',
            background: open ? '#EBF6FD' : '',
            cursor: 'pointer',
          }}
        >
          <Tooltip title="Select Page Size">
            <div
              style={{
                background: open ? '#EBF6FD' : '',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {totalRecords !== 0 ? (
                <span
                  style={{
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    color: theme.text.primary,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                  id="custom-header-pagination"
                >
                  {value[0]?.mainText || ''}
                </span>
              ) : (
                <span
                  style={{
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    color: theme.text.primary,
                  }}
                  id="custom-header-pagination"
                >
                  {'0 / page'}
                </span>
              )}
            </div>
          </Tooltip>
          {open ? (
            <img
              src={SHARED_SVGS.ArrowUpNew}
              width={18}
              style={{ marginTop: 4 }}
              alt=""
            />
          ) : (
            <img
              src={SHARED_SVGS.ArrowDownDark}
              width={18}
              style={{ marginTop: 4 }}
              alt=""
            />
          )}
        </div>
      )}
      on={'click'}
      position={['bottom center', 'bottom left', 'bottom right']}
      onOpen={() => setFocus(true)}
      onClose={() => setFocus(false)}
      open={focus}
      closeOnDocumentClick
      arrow={false}
      contentStyle={{
        padding: 0,
        border: 'none',
        background: 'transparent',
        zIndex: 99999,
        margin: '2px 5px',
      }}
    >
      {renderDropdown()}
    </Popup>
  );
};

export default PaginationDropDown;
