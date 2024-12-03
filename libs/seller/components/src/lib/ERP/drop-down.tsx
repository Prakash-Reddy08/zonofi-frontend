import React, { useContext, useEffect, useRef, useState } from 'react';
import { Avatar, CustomSvg, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import './drop-down.scss';
import { isEmpty } from 'lodash';

interface Option {
  id: string;
  text1: string;
  text2?: string;
}
interface DropDownProps {
  selectedValue: string;
  disabled?: boolean;
  master: string;
  onSelectOption: (selectedOption: Option) => void;
  options?: Option[];
  optionsCustomClass?: string;
  hideAvatar?: boolean;
  showViewAll?: boolean;
  onClickViewAll?: () => void;
  showCreateNew?: boolean;
  onClickCreateNew?: () => void;
  selectedValueStyle?: any;
}

export const DropDown: React.FC<DropDownProps> = (props) => {
  const {
    selectedValue,
    master,
    disabled,
    onSelectOption,
    options,
    optionsCustomClass = '',
    hideAvatar = false,
    showViewAll,
    onClickViewAll,
    showCreateNew,
    onClickCreateNew,
    selectedValueStyle,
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
          if (!disabled) {
            setShowOption(!showOption);
            updateDropdownPosition();
          }
        }}
      >
        <span
          style={{
            ...theme.fontConfig.regular,
            fontSize: '14px',
            whiteSpace: 'nowrap',
            cursor: 'pointer',
            minWidth: 60,
            ...selectedValueStyle,
          }}
        >
          {isEmpty(selectedValue) ? '-' : selectedValue}
        </span>
        <CustomSvg
          svg={
            showOption
              ? SHARED_SVGS.UpIconComponent
              : SHARED_SVGS.DownIconComponent
          }
          colors={disabled ? { fill: '#8a8989', stroke: '#8a8989' } : {}}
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
          {showCreateNew && (
            <div
              className="drop-down-create-customer-con"
              onClick={() => {
                onClickCreateNew && onClickCreateNew();
                setShowOption(false);
              }}
            >
              <div className="drop-down-add-circle">
                <img
                  alt="plus"
                  src={SHARED_SVGS.Plus}
                  width="8px"
                  height="8px"
                />
              </div>
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: '14px',
                  color: '#414854',
                  textWrap: 'nowrap',
                }}
              >
                Create as New {master?.substring(0, master?.length - 1)}
              </span>
            </div>
          )}
          {options?.length !== 0 && (
            <>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: '12px',
                  color: '#8590A2',
                  padding: '8px 12px',
                }}
              >
                Recommended {master}
              </span>
              <div>
                {options.map((option) => (
                  <div
                    className={`drop-down-option-item ${optionsCustomClass}`}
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
            </>
          )}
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
