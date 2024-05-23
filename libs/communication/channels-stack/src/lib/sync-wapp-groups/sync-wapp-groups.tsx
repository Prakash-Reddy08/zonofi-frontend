import React, { useContext, useEffect, useState } from 'react';
import './sync-wapp-groups.scss';
import { AllInclusiveTable, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ColumnConfig } from '@zonofi/seller-rtk-store';
import { Avatar } from '../avatar/avatar';
import { Button, Drawer } from '@mui/material';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { data } from './dummydata';

export const SyncWAppGroups: React.FC<{
  open: boolean;
  setOpen: (val: boolean) => any;
}> = ({ open, setOpen }) => {
  const { theme } = useContext(ThemeContext);

  const [selectedGroup, setSelectedGroup] = useState<number>();

  const columnConfig: Record<any, ColumnConfig> = {
    sNo: {
      name: 'S.No.',
      field: 'checkboxNavigate',
      isCheckboxField: true,
    },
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

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    {
      checkboxIcon: COMMS_SVGS.CheckboxUncheckedSVG,
      handleCheckboxClick: () => {},
    }
  );

  const getRowCellDataMap = (data: any[]) => {
    return data?.map((item, index) => {
      return {
        sNo: {
          title: (index + 1)?.toString(),
          image: (
            <div
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
            >
              <COMMS_SVGS.CheckboxUnchecked />
            </div>
          ),
          isHyperLink: false,
          navigate: () => {},
        },
        customerName: item?.name,
        mobileNumber: item?.mobileNumber,
        status: 'Pending',
      };
    });
  };

  useEffect(() => {
    if (data?.groups?.length !== 0) {
      setSelectedGroup(data?.groups?.[0]?.groupId);
    }
  }, [data]);

  return (
    <Drawer
      open={open}
      onClose={() => setOpen(false)}
      anchor="right"
      PaperProps={{
        sx: { width: '70%', overflowX: 'hidden', zIndex: 999999 },
      }}
      style={{
        backdropFilter: 'blur(8px)',
      }}
      id="sync-wapp-groups"
    >
      <div className="sync-wapp-groups-root">
        <div className="sync-wapp-groups-header">
          <div>
            <span className="" style={{ ...theme.fontConfig.semiBold }}>
              Sync WhatsApp Groups
            </span>
          </div>
          <Button className="sync-wapp-groups-close">
            <img
              src={SHARED_SVGS.CloseIconOutline}
              onClick={() => setOpen(false)}
            />
          </Button>
        </div>
        <div className="sync-wapp-groups-main">
          <div className="sync-wapp-groups-main-header">
            <div className="sync-wapp-groups-list-header">
              <span
                className="sync-wapp-groups-list-header-text"
                style={{ ...theme.fontConfig.semiBold }}
              >
                5 Groups
              </span>
              <span
                className="sync-wapp-groups-list-header-text"
                style={{
                  ...theme.fontConfig.regular,
                  color: '#6e6e6e',
                  fontSize: 12,
                }}
              >
                extracted from your WhatsApp
              </span>
            </div>
            <div className="sync-wapp-groups-details-header">
              <div className="sync-wapp-groups-details-title">
                <Avatar
                  title={
                    data?.groups?.find(
                      (group) => group?.groupId === selectedGroup
                    )?.name
                  }
                />
                <div className="sync-wapp-groups-details-title-name">
                  <span
                    style={{
                      ...theme.fontConfig.regular,
                    }}
                  >
                    {
                      data?.groups?.find(
                        (group) => group?.groupId === selectedGroup
                      )?.name
                    }
                  </span>
                  <span
                    style={{
                      ...theme.fontConfig.regular,
                      color: '#6e6e6e',
                      fontSize: 12,
                    }}
                  >
                    Mapping...
                  </span>
                </div>
              </div>
              <div></div>
            </div>
          </div>
          <div className="sync-wapp-groups-main-content">
            <div className="sync-wapp-groups-list">
              <div className="sync-wapp-groups-section">
                <span
                  className="sync-wapp-groups-heading"
                  style={{ ...theme.fontConfig.regular }}
                >
                  New Groups
                </span>
                {data?.groups?.map((group) => {
                  return (
                    <div
                      className={`sync-wapp-groups-list-item ${
                        group?.groupId === selectedGroup ? 'selected-group' : ''
                      }`}
                      onClick={() => setSelectedGroup(group?.groupId)}
                    >
                      <Avatar title={group?.name} />
                      <span
                        className="sync-wapp-groups-list-item-name"
                        style={{ ...theme.fontConfig.regular }}
                      >
                        {group?.name}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="sync-wapp-groups-section">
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
                    Tamil Nadu
                  </span>
                </div>
              </div>
            </div>
            <div className="sync-wapp-groups-details">
              <AllInclusiveTable
                columns={columns}
                data={getRowCellDataMap(
                  data?.groups?.find((item) => item?.groupId === selectedGroup)
                    ?.customers ?? []
                )}
              />
              <div className="sync-wapp-action-footer">
                <div className="sync-wapp-action-bar">
                  <span
                    className="sync-wapp-selected-text"
                    style={theme.fontConfig.semiBold}
                  >
                    Mapping
                  </span>
                  <button
                    style={theme.fontConfig.semiBold}
                    onClick={() => {}}
                    disabled={true}
                  >
                    Sync Contacts
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Drawer>
  );
};
