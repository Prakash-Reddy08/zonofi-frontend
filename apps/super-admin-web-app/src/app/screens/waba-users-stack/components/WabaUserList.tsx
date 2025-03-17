import { ColumnConfig, ColumnKey, Version } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable } from '@zonofi/shared';
import { GetString, ZoAvatar } from '@zonofi/zo-components';
import React from 'react';

import '../wabaUser.scss';
import { useNavigate } from 'react-router-dom';
import { SUPER_SVGS } from '@zonofi/super-admin-components';
import { VersionControl } from './version-control';

interface WabaUserListProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  userList: any;
  wabakebabMenuOptions: any;
  setVersionUpgradeDrawer: (boolean) => void;
  setWabaUser: (any) => void;
  versionList: Version[];
}

export const WabaUserList: React.FC<WabaUserListProps> = ({
  columnConfig,
  userList,
  wabakebabMenuOptions,
  setVersionUpgradeDrawer,
  setWabaUser,
  versionList,
}) => {
  const columns = useReactTableCell(columnConfig);
  const navigate = useNavigate();

  const getRowCellDataMap = (userList: any[]) => {
    return userList.map((item: any, key) => ({
      sNo: key + 1,
      principal: (
        <div className="principal-container">
          <ZoAvatar title={item?.principal} />
          <span className="principal-container-name">{item?.principal}</span>
        </div>
      ),
      wabaphonenumber: item?.wabaphonenumber,
      wabaId: item?.wabaId,
      projectName: item?.projectName,
      currentVersion: (
        <VersionControl
          version="v40.23"
          date="5 days"
          hoverText="current"
          screen="each"
        />
      ),
      // newVersion: versionControl('v40.23', '5 days', 'Upgrade', 'each'),
      action: (
        //
        <div
          style={{
            display: 'flex',
            gap: '8px',
            padding: '4px 8px',
            cursor: 'pointer',
          }}
          className="super-admin-waba-upgrade-version primary-font-semibold"
          onClick={() => {
            setWabaUser(item);
            setVersionUpgradeDrawer(true);
          }}
        >
          <img
            src={SUPER_SVGS.Upgrade}
            alt="upgrade-version"
            width={16}
            height={16}
          />
          <GetString
            text="Upgrade"
            fontColor="#32A7E8"
            fontSize="12px"
            fontStyle="semibold"
          />
        </div>
      ),
    }));
  };
  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(userList ?? [])}
    />
  );
};
