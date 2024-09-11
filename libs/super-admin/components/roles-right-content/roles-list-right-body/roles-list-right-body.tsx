import { Z_PNGS, Z_SVGS } from '@zonofi/seller-design-system';
import { Permission, Role, Slug } from '@zonofi/seller-rtk-store';
import { colors, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import _ from 'lodash';
import React, { useContext } from 'react';
import { Text, ScrollView, View, Image } from 'react-native';
import './roles-list-right-body.scss';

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
      <div className='functional_header'>
        <div className='title zono-font-semiBold'>
          Functional Access
        </div>
        <div className='details'
          style={{
            // color: theme.enableEdit ? theme.text.primary : '#808285',
          }}
        >
          {`${accessCounts.fullAccess} Full Access | ${accessCounts.readCount} Read Access | ${accessCounts.writeCount} Write Access`}
        </div>
      </div>
    );
  };

  const renderPermissionItem = (item: Permission) => {
    return (
      <div className="permission_item">
        <div className="permission_left_sec">
          <div className="title zono-font-semiBold">
            {_.startCase(item.code)}
          </div>
          <div className='content zono-font-semiBold'>
            {`Grants permissions for ${_.startCase(item.code)}`}
          </div>
        </div>
        <div className="permission_right_sec zono-font-regular">
          <div className="read_write">
            <div className="icon">
              <img
                src={
                  doesPermisssionExist(item.slugs, 'read')
                    ? SHARED_SVGS.CheckBoxGreenSVG
                    : Z_SVGS.DefaultCheck
                }
                style={{ height: 16, width: 16, top: 1 }}
              />
            </div>
            <div className='content'>
              Read
            </div>
          </div>
          <div className='read_write'>
            <div className='icon'>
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
            <div className='content'>
              Write
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className='roledata_section'>
      {renderBodyHeader()}
      <div className='permissions_sec'>
        {selectedRoleData?.permissions.map((item) => {
          return renderPermissionItem(item);
        })}
      </div>
    </div>
  );
};
export default RolesRightBody;
