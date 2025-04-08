import {
  ColumnConfig,
  ColumnKey,
  dispatch,
  updateSelectedWabaUser,
  Version,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, USERS_LIST } from '@zonofi/shared';
import { GetString, ZoAvatar } from '@zonofi/zo-components';
import React from 'react';

import '../wabaUser.scss';
import { useNavigate } from 'react-router-dom';
import { getPhoneNo, SUPER_SVGS } from '@zonofi/super-admin-components';
import { VersionControl } from './version-control';

interface WabaUserListProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  userList: any;
  wabakebabMenuOptions: any;
  setVersionUpgradeDrawer: (boolean) => void;
  setWabaUser: (any) => void;
  versionList: Version[];
  wabaUsersList: any[];
}

export const WabaUserList: React.FC<WabaUserListProps> = ({
  columnConfig,
  userList,
  wabakebabMenuOptions,
  setVersionUpgradeDrawer,
  setWabaUser,
  versionList,
  wabaUsersList,
}) => {
  console.log('Received Waba Users List: ', wabaUsersList);
  const columns = useReactTableCell(columnConfig);
  const navigate = useNavigate();

  const getRowCellDataMap = (userList: any[]) => {
    return userList?.map((user: any, key) => ({
      sNo: key + 1,
      principal: (
        <div
          className="principal-container"
          onClick={() => {
            dispatch(updateSelectedWabaUser(user));
            const templateDetailsUrl = `${USERS_LIST.WABA_USERS_TEMPLATES}?wabaId=${user?.wabaId}&projectId=${user?.projectId}`;
            navigate(templateDetailsUrl);
          }}
        >
          <ZoAvatar title={user?.displayName} />
          <span className="principal-container-name">{user?.displayName}</span>
        </div>
      ),
      wabaphonenumber: getPhoneNo(user?.whatsappPhoneNo as string),
      wabaId: user?.wabaId,
      projectId: user?.projectId,
      currentVersion: (
        <VersionControl
          version={user?.tag}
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
            setWabaUser(user);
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
      data={getRowCellDataMap(wabaUsersList ?? [])}
      overrideCellWidth={true}
      customStyles={{
        borderTop: '1px solid #EEEFF2',
        borderBottom: '1px solid #EEEFF2',
      }}
      wrapperClassName={'fixWabaUserColumn'}
    />
  );
};
