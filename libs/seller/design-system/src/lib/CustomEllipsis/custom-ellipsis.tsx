import React, { FC, ReactNode, useContext } from 'react';
import { TouchableOpacity, StyleProp, ViewStyle } from 'react-native';
import { ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import Popup from 'reactjs-popup';

const titleTruncate = (title: string, total: number) => {
  return title && title.length > total
    ? `${title.substring(0, total - 5)}...`
    : title;
};

interface CustomEllipsisProps {
  content: string;
  underline?: boolean;
  postScript?: string;
  maxLength?: number;
  disableHoverText?: boolean;
  customTextStyle?: React.CSSProperties;
  customClass?: string;
}

export const CustomEllipsis: FC<CustomEllipsisProps> = ({
  content,
  underline,
  postScript,
  maxLength,
  disableHoverText,
  customTextStyle,
  customClass,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const mL = maxLength ? maxLength : 45;

  if (content.length < mL || disableHoverText) {
    return (
      <span>
        <span
          style={
            customTextStyle
              ? customTextStyle
              : {
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 16,
                  width: '12rem',
                  whiteSpace: 'nowrap',

                  textDecoration: underline ? 'underline' : 'none',
                  color: underline ? theme.table.underline : theme.text.primary,
                }
          }
          className={customClass}
        >
          {titleTruncate(content ?? '-', mL)}
        </span>
        <span> {postScript ?? ''}</span>
      </span>
    );
  } else {
    return (
      <Popup
        trigger={
          <span>
            <span
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 16,
                width: '12rem',
                overflow: 'hidden',
                whiteSpace: 'nowrap',
                //   textOverflow: 'ellipsis',

                textDecoration: underline ? 'underline' : 'none',
                color: underline ? theme.table.underline : theme.text.primary,
                cursor: 'pointer',
              }}
            >
              {titleTruncate(content ?? '-', mL)}
            </span>
            <span> {postScript ?? ''}</span>
          </span>
        }
        arrowStyle={{ color: 'transparent' }}
        on={['hover', 'focus']}
      >
        <TouchableOpacity
          style={{
            width: '100%',
            backgroundColor: theme?.menu?.background,
            padding: 10,
            borderRadius: 5,
            elevation: 3,
            shadowColor: '#00000029',
            shadowOffset: {
              width: 0,
              height: 3,
            },
            shadowOpacity: 0.6,
            shadowRadius: 6,
          }}
        >
          <span
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              overflow: 'hidden',
              whiteSpace: 'nowrap',
              textOverflow: 'ellipsis',

              textDecoration: underline ? 'underline' : 'none',
              color: underline ? theme.table.underline : theme.text.primary,
            }}
          >
            {content}
          </span>
        </TouchableOpacity>
      </Popup>
    );
  }
};

export default CustomEllipsis;
