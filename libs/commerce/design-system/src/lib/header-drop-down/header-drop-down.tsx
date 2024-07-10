import React, { useContext, useEffect, useRef, useState } from 'react';
import DropDownItem, { DropDownProps } from '../drop-down-Item/DropDownItem';
import { ThemeContext, colors } from '@zonofi/shared';
interface HeaderDropDownProps {
  /**
   * Provide the dropdonn title,
   */
  dropDownTitle: string;
  /**
   * Icon to be shown on the left side of the dropdown title.
   */
  leftIcon?: React.JSX.Element;
  /**
   * Icon to be shown on the right side of the dropdown title.
   */
  rightIcon?: React.JSX.Element;
  /**
   * Provide the dropdown list items
   */
  doropDownItems: DropDownProps[];
}

export const HeaderDropDown = (props: HeaderDropDownProps) => {
  const { dropDownTitle, doropDownItems, leftIcon, rightIcon } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const [schemeBgColor, setSchemeBgColor] = useState('transparent');
  const [popup, setPopup] = useState(false);
  const divRef = useRef(null);

  const handleClickOutside = (event: any) => {
    //@ts-ignore
    if (divRef.current && !divRef?.current?.contains(event.target)) {
      setPopup(false);
    }
  };

  useEffect(() => {
    document.addEventListener('click', handleClickOutside);

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);
  return (
    <div ref={divRef} style={{ position: 'relative' }}>
      <div
        onClick={() => setPopup(!popup)}
        onMouseEnter={() => setSchemeBgColor('#e8f4fb')}
        onMouseLeave={() => setSchemeBgColor('transparent')}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: (popup && '#e8f4fb') || schemeBgColor,
          border:
            schemeBgColor !== 'transparent' || popup ? '1px solid #2C9AD9' : '',
          borderRadius: '4px',
          padding: '8px',
          width: '130px',
          height: '38px',
          gap: '8px',
        }}
      >
        {leftIcon && leftIcon}
        <span
          style={{
            color: '#2C9AD9',
            fontSize: '16px',
            fontFamily: theme.fontConfig.bold.fontFamily,
            fontWeight: theme.fontConfig.semiBold.fontWeight,
            whiteSpace: 'nowrap',
          }}
        >
          {dropDownTitle}
        </span>
        {rightIcon && rightIcon}
      </div>
      {popup && (
        <div
          onMouseEnter={() => setSchemeBgColor('#e8f4fb')}
          onMouseLeave={() => setSchemeBgColor('transparent')}
          style={{
            position: 'absolute',
            backgroundColor: theme.dropDown.background,
            borderWidth: '1px',
            borderColor: colors.chineseWhite.primary,
            borderRadius: '6px',
            borderStyle: 'solid',
          }}
        >
          {doropDownItems.map((item: DropDownProps) => (
            <DropDownItem
              name={item.name}
              icon={item.icon}
              svgIcon={item.svgIcon}
              onClick={() => {item.onClick(); setPopup(false);}}
            />
          ))}
        </div>
      )}
    </div>
  );
};
