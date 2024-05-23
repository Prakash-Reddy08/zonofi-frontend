import React, { useContext, useEffect, useMemo, useState } from 'react';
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
  const [selectedUsers, setSelectedUsers] = useState<any[]>([]);

  const selectedGroupCustomers = useMemo(() => {
    return data?.groups?.find((item) => item?.groupId === selectedGroup)
      ?.customers;
  }, [data, selectedGroup]);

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

  const checkboxData = {
    checkboxIcon:
      selectedUsers?.length === selectedGroupCustomers?.length
        ? COMMS_SVGS.CheckboxCheckedSVG
        : selectedUsers?.length > 0
        ? COMMS_SVGS.CheckboxNeutralSVG
        : COMMS_SVGS.CheckboxUncheckedSVG,
    handleCheckboxClick: () => {
      if (selectedUsers?.length > 0) {
        setSelectedUsers([]);
      } else {
        setSelectedUsers(selectedGroupCustomers ?? []);
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const onCheck = (item: any) => {
    if (selectedUsers?.find((i) => i?.id === item?.id)) {
      setSelectedUsers((prevState) => {
        return [...(prevState?.filter((i) => i?.id !== item?.id) || [])];
      });
    } else {
      setSelectedUsers((prevState) => {
        return [...prevState, item];
      });
    }
  };

  const getRowCellDataMap = (data: any[]) => {
    return data?.map((item, index) => {
      const isSelected = selectedUsers?.find((user) => user?.id === item?.id);
      const statusColor = () => {
        if (item?.status === 'To Be Added') {
          return '#2ABB7F';
        }
        if (item?.status === 'To Be Removed') {
          return '#DD360C';
        }
        return '#626F86';
      };

      return {
        sNo: {
          title: (index + 1)?.toString(),
          image: (
            <div
              style={{
                paddingRight: 20,
                paddingLeft: 5,
              }}
              onClick={() => onCheck(item)}
            >
              {isSelected ? (
                <COMMS_SVGS.CheckboxChecked
                  style={{
                    marginRight: 10,
                    cursor: 'pointer',
                    color: theme.secondary,
                  }}
                />
              ) : (
                <COMMS_SVGS.CheckboxUnchecked
                  style={{
                    marginRight: 10,
                    cursor: 'pointer',
                    color: theme.secondary,
                  }}
                />
              )}
            </div>
          ),
          isHyperLink: false,
          navigate: () => {},
        },
        customerName: item?.name,
        mobileNumber: item?.mobileNumber,
        status: <span style={{ color: statusColor() }}>{item?.status}</span>,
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
                    className="sync-wapp-groups-details-title-status"
                    style={{
                      ...theme.fontConfig.regular,
                    }}
                  >
                    14 New Customers
                    <div className="dot" />
                    220 Existing Customers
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
                      onClick={() => {
                        setSelectedGroup(group?.groupId);
                        setSelectedUsers([]);
                      }}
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
                <div
                  className="sync-wapp-groups-list-item"
                  onClick={() => {
                    setSelectedGroup(1000);
                    setSelectedUsers([]);
                  }}
                >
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
                data={getRowCellDataMap(selectedGroupCustomers ?? [])}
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
                    disabled={selectedUsers?.length === 0}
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
