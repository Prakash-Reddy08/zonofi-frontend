import { Z_PNGS, Z_SVGS } from '@zonofi/seller-design-system';
import { Permission, Role, Slug } from '@zonofi/seller-rtk-store';
import { colors, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import { Text, ScrollView, View, Image } from 'react-native';

type RolesRightBodyProps = {
  selectedRoleData: Role;
};

interface AccessCount {
  readCount: number;
  writeCount: number;
  fullAccess: number;
}

function doesPermisssionExist(slugs: Slug[], type: 'read' | 'write') {
  if (
    slugs[0]?.slug?.split('_').includes(type) ||
    slugs[1]?.slug?.split('_').includes(type)
  ) {
    return true;
  }
  return false;
}

const getAccessCount = (selectedRoleData: Role): AccessCount => {
  let readCount = 0;
  let writeCount = 0;
  let fullAccess = 0;

  selectedRoleData?.permissions.map((item) => {
    if (
      item?.slugs[0]?.slug?.split('_').includes('write') ||
      item?.slugs[1]?.slug?.split('_').includes('write')
    ) {
      if (
        item?.slugs[0]?.slug?.split('_').includes('read') ||
        item?.slugs[1]?.slug?.split('_').includes('read')
      ) {
        fullAccess++;
      } else {
        writeCount++;
      }
    }

    if (
      item?.slugs[0]?.slug?.split('_').includes('read') ||
      item?.slugs[1]?.slug?.split('_').includes('read')
    ) {
      if (
        !(
          item?.slugs[0]?.slug?.split('_').includes('write') ||
          item?.slugs[1]?.slug?.split('_').includes('write')
        )
      ) {
        readCount++;
      }
    }
  });
  return { readCount, writeCount, fullAccess };
};

const RolesRightBody: React.FC<RolesRightBodyProps> = ({
  selectedRoleData,
}) => {
  const { theme } = useContext(ThemeContext);

  const accessCounts = getAccessCount(selectedRoleData);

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
          {`${accessCounts.fullAccess} Full Access | ${accessCounts.readCount} Read Access | ${accessCounts.writeCount} Write Access`}
        </div>
      </div>
    );
  };

  const renderPermissionItem = (item: Permission) => {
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
            {_.startCase(item.code)}
          </div>
          <div
            style={{
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: colors.gray.primary,
              fontSize: 14,
              marginTop: 2,
            }}
          >
            {`Grants permissions for ${_.startCase(item.code)}`}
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
                  uri: doesPermisssionExist(item.slugs, 'read')
                    ? SHARED_SVGS.CheckBoxGreenSVG
                    : Z_SVGS.DefaultCheck,
                }}
                style={{ height: 16, width: 16, top: 1 }}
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
                  uri: doesPermisssionExist(item.slugs, 'write')
                    ? SHARED_SVGS.CheckBoxGreenSVG
                    : Z_SVGS.DefaultCheck,
                }}
                // @ts-ignore
                style={{ height: 16, width: 16, top: 1 }}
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
      <div
        style={{ overflowY: 'auto', scrollbarWidth: 'thin', height: '70vh' }}
      >
        {selectedRoleData?.permissions.map((item) => {
          return renderPermissionItem(item);
        })}
      </div>
    </div>
  );
};
export default RolesRightBody;
