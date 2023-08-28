/* eslint-disable-next-line */
import React, { useContext } from 'react';
import { Avatar } from '../avatar/avatar';
import { ThemeContext } from '../contexts/ThemeContext';
import { titleTruncate } from '../helpers';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';
import { View, Text, TouchableOpacity } from 'react-native';
export interface AvatarNameStatusProps {
  companyName: string;
  profilePic: string;
  status: string;
  onClick: () => void;
  textStyle?: React.CSSProperties;
  textOverflowLimit?: number;
}

export function AvatarNameStatus(props: AvatarNameStatusProps) {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const renderContext = (color: string, status: string, icon: any[]) => (
    <div style={{ flexDirection: 'row', alignItems: 'center' }}>
      <span
        style={{
          fontSize: 12,
          fontFamily: theme.fontConfig.regular.fontFamily,
          color: color,
          marginRight: 5,
        }}
      >
        {status}
      </span>
      {icon?.length > 0 && (
        <Icon type={icon[0]} name={icon[1]} size={10} color={color} />
      )}
    </div>
  );

  const getStatus = (status: string) => {
    switch (status) {
      case 'P':
        return 'Invited';
      case 'N':
        return 'Not Invited';
      case 'A':
        return 'Accepted';
      default:
        return '';
    }
  };

  const renderStatus = (value: string) => {
    const status = getStatus(value);
    switch (value) {
      case 'P':
        return renderContext('#F39C26', status, ['entypo', 'back-in-time']);
      case 'N':
        return renderContext(theme.text.primary, status, []);
      case 'A':
        return renderContext('#4F9E52', status, ['antdesign', 'checkcircle']);
      default:
        return '';
    }
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        paddingBottom: 5,
        paddingTop: 5,
        marginLeft: '10px',
      }}
    >
      <span style={{ textDecoration: 'none', marginRight: 12 }}>
        <Avatar
          title={props.companyName}
          cfa={true}
          profileUrl={props.profilePic}
          size={32}
        />
      </span>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '12rem',
          maxWidth: '85%',
        }}
      >
        {props?.companyName?.length < (props?.textOverflowLimit ?? 12) ? (
          <span
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              width: '12rem',
              whiteSpace: 'nowrap',
              textDecoration: 'underline',
              color: theme.table.underline,
              ...(props.textStyle ? props.textStyle : {}),
            }}
          >
            {props.companyName}
          </span>
        ) : (
          <Popup
            trigger={
              <span
                style={{
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 16,
                  width: '12rem',
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                  textDecoration: 'underline',
                  color: theme.table.underline,
                  cursor: 'pointer',
                  ...(props.textStyle ? props.textStyle : {}),
                }}
                onClick={() => props.onClick()}
              >
                {titleTruncate(
                  props.companyName ?? '-',
                  props.textOverflowLimit ?? 12
                )}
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
              onPress={() => props.onClick()}
            >
              <span
                style={{
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  fontSize: 16,
                  overflow: 'hidden',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                  textDecoration: 'underline',
                  color: theme.table.underline,
                  ...(props.textStyle ? props.textStyle : {}),
                }}
              >
                {props.companyName}
              </span>
            </TouchableOpacity>
          </Popup>
        )}
        {['P', 'N', 'A'].includes(props?.status) && (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              marginTop: 4,
            }}
          >
            {renderStatus(props?.status)}
          </div>
        )}
      </div>
    </div>
  );
}

export default AvatarNameStatus;
