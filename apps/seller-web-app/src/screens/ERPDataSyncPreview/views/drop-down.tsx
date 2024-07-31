import React, { useContext, useEffect, useRef, useState } from 'react';
import { Avatar, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import './drop-down.scss';

interface Option {
  id: string;
  text1: string;
  text2?: string;
}
interface DropDownProps {
  selectedValue: string;
  master: string;
  onSelectOption: (selectedOption: Option) => any;
  options?: Option[];
  hideAvatar?: boolean;
  showViewAll?: boolean;
  onClickViewAll?: () => any;
}

export const DropDown: React.FC<DropDownProps> = (props) => {
  const {
    selectedValue,
    master,
    onSelectOption,
    options,
    hideAvatar = false,
    showViewAll,
    onClickViewAll,
  } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [showOption, setShowOption] = useState(false);
  const [dropUp, setDropUp] = useState(false);

  const wrapperRef = useRef(null);
  const optionListRef = useRef(null);

  const handleClickOutside = (event) => {
    if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
      if (
        optionListRef.current &&
        !optionListRef.current.contains(event.target)
      ) {
        console.log('handle click outside');
        setShowOption(false);
      }
    }
  };

  const updateDropdownPosition = () => {
    if (wrapperRef.current && optionListRef.current) {
      const wrapperRect = wrapperRef.current.getBoundingClientRect();
      const optionListRect = optionListRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      if (wrapperRect.bottom + optionListRect.height > viewportHeight) {
        setDropUp(true);
      } else {
        setDropUp(false);
      }
    }
  };

  useEffect(() => {
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('resize', updateDropdownPosition);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('resize', updateDropdownPosition);
    };
  }, []);

  useEffect(() => {
    updateDropdownPosition();
  }, [showOption]);

  return (
    <div className="erp-sync-dropdown">
      <div
        className="drop-down-main-con"
        ref={wrapperRef}
        onClick={() => {
          console.log('on dropdown click');
          setShowOption(!showOption);
          updateDropdownPosition();
        }}
      >
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: '14px',
            whiteSpace: 'nowrap',
            cursor: 'pointer',
          }}
        >
          {selectedValue}
        </span>
        <img
          alt="icon"
          src={showOption ? SHARED_SVGS.UpIcon : SHARED_SVGS.DownIcon}
          width="12px"
          height="7px"
        />
      </div>
      {showOption && (
        <div
          className={`drop-down-option-list ${
            dropUp ? 'drop-down-drop-up' : ''
          }`}
          ref={optionListRef}
        >
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '12px',
              color: '#8590A2',
              padding: '12px 12px 8px 12px',
            }}
          >
            Recommended {master}
          </span>
          <div>
            {options.map((option) => (
              <div
                className="drop-down-option-item"
                onClick={() => {
                  onSelectOption(option);
                  setShowOption(false);
                }}
              >
                {!hideAvatar && (
                  <Avatar cfa={true} title={option.text1} size={24} />
                )}
                <span
                  style={{
                    ...theme.fontConfig.regular,
                    fontSize: '14px',
                    color: '#414854',
                  }}
                >
                  {option.text1}
                </span>
                {option.text2 && (
                  <span
                    style={{
                      ...theme.fontConfig.regular,
                      fontSize: '12px',
                      color: '#8590A2',
                    }}
                  >
                    {option.text2}
                  </span>
                )}
              </div>
            ))}
          </div>
          {showViewAll && (
            <span
              className="drop-down-view-all"
              style={theme.fontConfig.semiBold}
              onClick={onClickViewAll}
            >
              View All {master}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
