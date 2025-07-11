import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { colors } from '../colors/colors';

export interface DrawerTabProps {
  focused: boolean;
  icon?: JSX.Element;
  text: string;
  width?: number;
  marginLeft?: number;
}

export const DrawerTab: React.FC<DrawerTabProps> = ({
  focused,
  icon,
  text,
  width,
  marginLeft,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <div
      style={{
        borderBottomWidth: 3,
        borderBottomStyle: 'solid',
        borderBottomColor: focused ? theme.secondary : colors.transparent.color,
        paddingTop: 15,
        paddingBottom: 15,
        paddingLeft: 4,
        paddingRight: 4,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: width ? width + 38 : 'auto',
        maxWidth: width ? width + 38 : 'auto',
        marginLeft,
      }}
    >
      {icon}
      <span
        style={{
          fontFamily: focused
            ? theme.fontConfig.semiBold.fontFamily
            : theme.fontConfig.regular.fontFamily,
          fontSize: 14,
          color: focused ? theme.secondary : theme.text.primary,
          marginLeft: 5,
          minWidth: width ?? 'auto',
        }}
      >
        {text}
      </span>
    </div>
  );
};

export default DrawerTab;
