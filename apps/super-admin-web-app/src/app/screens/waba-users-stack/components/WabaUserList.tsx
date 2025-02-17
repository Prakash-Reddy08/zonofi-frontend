import { ColumnConfig, ColumnKey } from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { AllInclusiveTable, SHARED_SVGS } from '@zonofi/shared';
import { KebabMenu, ZoAvatar } from '@zonofi/zo-components';
import React from 'react';

import '../wabaUser.scss';
import { useNavigate } from 'react-router-dom';
import { fontFamily } from '@mui/system';

interface WabaUserListProps {
  columnConfig: Record<ColumnKey, ColumnConfig>;
  userList: any;
  wabakebabMenuOptions: any;
}

export const versionControl = (
  version: string,
  date: string,
  hoverText: string,
  screen: string
) => {
  return (
    <div className="version-control-container">
      <div className="version-title-container">
        <span
          className="version-title-container-text"
          style={{
            fontWeight: screen === 'details' ? 600 : 400,
          }}
        >
          {version}
        </span>
        {hoverText && (
          <div
            className={`version-title-container-hover ${hoverText.toLowerCase()}`}
          >
            <span className="version-title-container-hover-text">
              {hoverText}
            </span>
          </div>
        )}
      </div>

      <div className="version-control-container-time">
        <img
          src={SHARED_SVGS?.TimeIcon}
          alt="duration"
          width={14}
          height={14}
        />
        <span className="version-control-container-time-text">{date} ago</span>
      </div>
    </div>
  );
};

export const WabaUserList: React.FC<WabaUserListProps> = ({
  columnConfig,
  userList,
  wabakebabMenuOptions,
}) => {
  const columns = useReactTableCell(columnConfig);
  const navigate = useNavigate();

  const getRowCellDataMap = (userList: any[]) => {
    return userList.map((item: any, key) => ({
      sNo: key + 1,
      principal: (
        <div className="principal-container">
          <ZoAvatar title={item?.principal} />
          <span className="principal-container-name" onClick={() => {}}>
            {item?.principal}
          </span>
        </div>
      ),
      wabaphonenumber: item?.wabaphonenumber,
      wabaId: item?.wabaId,
      projectName: item?.projectName,
      currentVersion: versionControl('v40.23', '5', 'latest', 'each'),
      newVersion: versionControl('v40.23', '5', 'upgrade', 'each'),
      action: (
        <KebabMenu options={wabakebabMenuOptions()} CamId={key.toString()} />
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
