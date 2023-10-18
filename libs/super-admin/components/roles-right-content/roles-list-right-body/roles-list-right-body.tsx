import { colors, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text, ScrollView, View, Image } from 'react-native';

type RolesRightBodyProps = {};

const permissionList = [
  'Orders',
  'PO file',
  'Tax',
  'Customers',
  'Claims',
  'Invoices  ',
  'Orders',
  'PO file',
  'Tax',
  'Customers',
  'Claims',
  'Invoices  ',
  'Orders',
  'PO file',
  'Tax',
  'Customers',
  'Claims',
  'Invoices  ',
];

const RolesRightBody: React.FC<RolesRightBodyProps> = () => {
  const { theme } = useContext(ThemeContext);

  const renderBodyHeader = () => {
    return (
      <div
        style={{
          marginTop: 24,
          paddingBottom: 24,
          flexDirection: 'column',
          display: 'flex',
          borderBottom: `1px solid ${theme.communication.userChatBubbleBg}`,
        }}
      >
        <div
          style={{
            fontSize: 20,
            color: theme.text.primary,
            fontFamily: theme.fontConfig.semiBold.fontFamily,
          }}
        >
          Functional Access
        </div>
        <div
          style={{
            color: theme.enableEdit ? theme.text.primary : '#808285',
            fontSize: 12,
            marginTop: 2,
          }}
        >
          {`${1} Full Access | ${1} Read Access | ${1} Write Access`}
        </div>
      </div>
    );
  };

  const renderPermissionItem = (item) => {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginTop: 32,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: theme.teritiary,
              fontSize: 16,
            }}
          >
            {item}
          </div>
          <div
            style={{
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: colors.gray.primary,
              fontSize: 14,
              marginTop: 2,
            }}
          >
            {`Grants permissions for ${item}`}
          </div>
        </div>
        <div
          style={{
            fontFamily: theme.fontConfig.regular.fontFamily,
            color: theme.teritiary,
            fontSize: 16,
            display: 'flex',
            flexDirection: 'row',
          }}
        >
          <div
            style={{
              marginRight: 50,
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Image
                source={{
                  uri: SHARED_SVGS.CheckBoxGreenSVG,
                }}
                style={{ height: 16, width: 16, top: '1px' }}
              />
            </div>
            <div
              style={{ marginLeft: 8, display: 'flex', alignItems: 'center' }}
            >
              Read
            </div>
          </div>
          <div
            style={{
              marginRight: 50,
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <Image
                source={{
                  uri: SHARED_SVGS.CheckBoxGreenSVG,
                }}
                style={{ height: 16, width: 16, top: '1px' }}
              />
            </div>
            <div
              style={{ marginLeft: 8, display: 'flex', alignItems: 'center' }}
            >
              Write
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div style={{ padding: '0px 24px 0px 24px' }}>
      {renderBodyHeader()}
      <div style={{ overflowY: 'auto', height: '70vh' }}>
        {permissionList.map((item) => {
          return renderPermissionItem(item);
        })}
      </div>
    </div>
  );
};
export default RolesRightBody;
