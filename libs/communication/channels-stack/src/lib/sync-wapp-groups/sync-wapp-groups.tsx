import React, { useContext } from 'react';
import './sync-wapp-groups.scss';
import { AllInclusiveTable, ThemeContext } from '@zonofi/shared';
import { CustomHeader } from '@zonofi/seller-design-system';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ColumnConfig } from '@zonofi/seller-rtk-store';
import { Avatar } from '../avatar/avatar';

export const SyncWAppGroups: React.FC = () => {
  const { theme } = useContext(ThemeContext);

  const columnConfig: Record<any, ColumnConfig> = {
    customerName: {
      name: 'Customer Name',
    },
    mobileNumber: {
      name: 'Mobile Number',
    },
    status: {
      name: 'Status',
    },
  };

  const columns = useReactTableCell(columnConfig);

  const getRowCellDataMap = () => {
    return [
      {
        customerName: 'Ably Enterprises',
        mobileNumber: '4545454545',
        status: 'Pending',
      },
    ];
  };

  return (
    <div className="sync-wapp-groups-root">
      <div className="sync-wapp-groups-list">
        <div className="sync-wapp-groups-section">
          <span
            className="sync-wapp-groups-heading"
            style={{ ...theme.fontConfig.regular }}
          >
            New Groups
          </span>
          <div className="sync-wapp-groups-list-item">
            <Avatar title="My WhatsApp Group" />
            <span
              className="sync-wapp-groups-list-item-name"
              style={{ ...theme.fontConfig.regular }}
            >
              My WhatsApp Group
            </span>
          </div>
        </div>
        <div className="sync-wapp-groups-section border-top">
          <span
            className="sync-wapp-groups-heading"
            style={{ ...theme.fontConfig.regular }}
          >
            Existing Groups
          </span>
          <div className="sync-wapp-groups-list-item">
            <Avatar title="Telangana" />
            <span
              className="sync-wapp-groups-list-item-name"
              style={{ ...theme.fontConfig.regular }}
            >
              Telangana
            </span>
          </div>
        </div>
      </div>
      <div className="sync-wapp-groups-details">
        {/* <CustomHeader
          left={[]}
          right={[]}
          heading={{
            text: '',
          }}
          search={{}}
        /> */}
        <AllInclusiveTable columns={columns} data={getRowCellDataMap()} />
      </div>
    </div>
  );
};
