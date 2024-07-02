import React, { useContext, useState } from 'react';
import { AllInclusiveTable, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import {
  AssignedCustomer,
  ColumnConfig,
  CustomerListResponse,
  MultiToastType,
  PreviewWhatsAppSyncCustomer,
  TeamMember,
  WhatsAppSyncCustomerStatus,
  WhatsAppSyncCustomerType,
  actionToastContent,
  dispatch,
  getWorkspaceId,
  updateActionToastData,
  useAppSelector,
  useAssignTeamMemberOrCustomerMutation,
  useDeleteTeamMemberOrCustomerMutation,
  NotificationTypeEnum,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { TailSpin } from 'react-loader-spinner';
import _, { isUndefined } from 'lodash';
import {
  Box,
  Checkbox,
  Chip,
  FormControl,
  InputLabel,
  ListItemText,
  MenuItem,
  Select,
  Tab,
  Tabs,
} from '@mui/material';
import { triggerToast } from '@zonofi/seller-design-system';
import { Avatar } from '../avatar/avatar';
// import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

export const AssignTeamMembersTable: React.FC<{
  customersList: AssignedCustomer[];
  selectedCustomers: AssignedCustomer[];
  setSelectedCustomers: (val: AssignedCustomer[]) => any;
  onSubmit: () => any;
  updateName: (name: string, rowIndex: number) => void;
  isReassignAPILoading: boolean;
  teamMembers: TeamMember[];
  selectedTeamMemberId: string;
  customerData: AssignedCustomer[];
  handleLoadMoreCustomers: () => void;
  hasMoreCustomers: boolean;
  isFetchingCustomers: boolean;
  fetchCustomersResponseData: CustomerListResponse | undefined;
  customerAssignedTeamMembersMap: any;
}> = ({
  onSubmit,
  updateName,
  customersList,
  selectedCustomers,
  setSelectedCustomers,
  isReassignAPILoading,
  teamMembers,
  selectedTeamMemberId,
  customerData,
  handleLoadMoreCustomers,
  hasMoreCustomers,
  isFetchingCustomers,
  fetchCustomersResponseData,
  customerAssignedTeamMembersMap,
}) => {
  const { theme } = useContext(ThemeContext);
  const [selectedTMToReplace, setSelectedTMToReplace] = useState<
    Array<string> | string
  >([]);
  const [assignTeamMemberAPI, assignTeamMemberResponse] =
    useAssignTeamMemberOrCustomerMutation();
  const [deleteTeamMemberAPI, deleteTeamMemberResponse] =
    useDeleteTeamMemberOrCustomerMutation();
  const workspaceId = useAppSelector(getWorkspaceId);
  const [tabValue, setTabValue] = useState<'assigned' | 'unassigned'>(
    'assigned'
  );
  const [assignedCount, setAssignedCount] = useState(0);
  const [removedCount, setRemovedCount] = useState(0);

  React.useEffect(() => {
    setSelectedCustomers([]);
    // setSelectedTMToReplace([selectedTeamMemberId]);
  }, [selectedTeamMemberId]);

  React.useEffect(() => {
    if (assignTeamMemberResponse?.isSuccess) {
      setSelectedTMToReplace([]);
      triggerToast({
        title: `${assignedCount} Team Members Assigned Successfully`,
        body: `${assignedCount} Team Members have been successfully assigned to ${selectedCustomers[0]?.name}`,
        orderId: undefined,
        inviteId: undefined,
        notificationType: NotificationTypeEnum?.TEXT,
        channelId: undefined,
        poFileId: undefined,
        orderType: undefined,
      });
    }
  }, [assignTeamMemberResponse]);

  React.useEffect(() => {
    if (deleteTeamMemberResponse?.isSuccess) {
      setSelectedTMToReplace([]);
      triggerToast({
        title: `${removedCount} Team Members Removed Successfully`,
        body: `${removedCount} Team Members have been successfully removed from ${selectedCustomers[0]?.name}`,
        orderId: undefined,
        inviteId: undefined,
        notificationType: NotificationTypeEnum?.TEXT,
        channelId: undefined,
        poFileId: undefined,
        orderType: undefined,
      });
    }
  }, [deleteTeamMemberResponse]);

  React.useEffect(() => {
    if (selectedCustomers?.length > 0) {
      console.log(
        selectedCustomers,
        customerAssignedTeamMembersMap,
        selectedTeamMemberId,
        'DEBUG HOJAAA'
      );
      //@ts-ignore
      let tmArray = customerAssignedTeamMembersMap[
        selectedCustomers[0]?.id
      ]?.map((item) => item.id);
      // tmArray = tmArray.filter(
      //   (obj1, i, arr) => arr.findIndex((obj2) => obj2.id === obj1.id) === i
      // );
      setSelectedTMToReplace(tmArray);
    }

    if (selectedCustomers?.length === 0) {
      setSelectedTMToReplace([]);
    }
  }, [selectedCustomers, customerAssignedTeamMembersMap, selectedTeamMemberId]);

  const columnConfig: Record<any, ColumnConfig> = {
    sNo: {
      name: 'S.No.',
      field: 'checkboxNavigate',
      isCheckboxField: true,
    },
    customerName: {
      name: 'Customer Name',
      isComponent: true,
    },
    mobileNumber: {
      name: 'Phone',
    },
    location: {
      name: 'Location',
    },
    // status: {
    //   name: 'Group Status',
    // },
  };

  const checkboxData = {
    checkboxIcon:
      selectedCustomers?.length === customersList?.length
        ? COMMS_SVGS.CheckboxCheckedSVG
        : selectedCustomers?.length > 0
        ? COMMS_SVGS.CheckboxNeutralSVG
        : COMMS_SVGS.CheckboxUncheckedSVG,
    handleCheckboxClick: () => {
      if (selectedCustomers?.length > 0) {
        setSelectedCustomers([]);
      } else {
        setSelectedCustomers(customersList ?? []);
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

  const getRowCellDataMap = (data: AssignedCustomer[]) => {
    return data?.map((item, index) => {
      const isSelected = selectedCustomers?.find(
        (user) => user?.id === item?.id
      );
      const statusColor = () => {
        // if (item?.type === WhatsAppSyncCustomerType.TEAM) {
        //   return '#626F86';
        // }
        // if (
        //   item?.status === WhatsAppSyncCustomerStatus.NEW_USER ||
        //   item?.status === WhatsAppSyncCustomerStatus.NOT_IN_GROUP
        // ) {
        //   return '#2ABB7F';
        // }
        // if (item?.status === WhatsAppSyncCustomerStatus.ALREADY_IN_GROUP) {
        //   return '#626F86';
        // }
        // if (item?.status === 'To Be Removed') {
        //   return '#DD360C';
        // }
        return '#626F86';
      };

      const statusText = () => {
        // if (
        //   item?.status === WhatsAppSyncCustomerStatus.NEW_USER ||
        //   item?.status === WhatsAppSyncCustomerStatus.NOT_IN_GROUP
        // ) {
        //   return (
        //     <>
        //       <COMMS_SVGS.GreenCircle /> <span>To Be Added</span>
        //     </>
        //   );
        // }
        // if (item?.status === WhatsAppSyncCustomerStatus.ALREADY_IN_GROUP) {
        //   return (
        //     <>
        //       <COMMS_SVGS.GreyTick /> <span>Existing</span>
        //     </>
        //   );
        // }
        return item?.name;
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
            >
              {isSelected ? (
                <COMMS_SVGS.CheckboxChecked
                  onClick={() =>
                    setSelectedCustomers(
                      selectedCustomers.filter((sc) => sc.id !== item.id)
                    )
                  }
                  style={{
                    marginRight: 10,
                    cursor: 'pointer',
                    color: theme.secondary,
                  }}
                />
              ) : (
                <COMMS_SVGS.CheckboxUnchecked
                  onClick={() => {
                    tabValue === 'assigned' &&
                      selectedCustomers.length !== 1 &&
                      setSelectedCustomers([...selectedCustomers, item]);
                    tabValue === 'unassigned' &&
                      setSelectedCustomers([...selectedCustomers, item]);
                  }}
                  style={
                    selectedCustomers.length === 1 && tabValue === 'assigned'
                      ? {
                          marginRight: 10,
                          cursor: 'not-allowed',
                          color: theme.secondary,
                          opacity: 0.3,
                        }
                      : {
                          marginRight: 10,
                          cursor: 'pointer',
                          color: theme.secondary,
                          opacity: isUndefined(item?.name) ? 0.3 : 1,
                        }
                  }
                />
              )}
            </div>
          ),
          isHyperLink: false,
          navigate: () => {},
        },
        customerName: item?.name || '-',
        mobileNumber: item?.phone ? `+${item?.phone}` : '-',
        location: item?.state || '-',
      };
    });
  };

  return !_.isEmpty(selectedTeamMemberId) ? (
    <>
      <span
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          height: '90%',
        }}
      >
        <Tabs
          value={tabValue}
          onChange={(e, val) => {
            setSelectedCustomers([]);
            setTabValue(val);
          }}
        >
          <Tab
            value="assigned"
            className="comms-font-size-medium"
            label={
              <span
                style={{
                  textTransform: 'none',
                }}
              >
                Assigned Customers
              </span>
            }
          />

          <Tab
            value="unassigned"
            className="comms-font-size-medium"
            label={
              <span
                style={{
                  textTransform: 'none',
                }}
              >
                Unassigned Customers
              </span>
            }
          />
        </Tabs>
        {tabValue === 'assigned' ? (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(customersList ?? [])}
          />
        ) : (
          <>
            <AllInclusiveTable
              columns={columns}
              data={getRowCellDataMap(customerData ?? [])}
            />
            {hasMoreCustomers &&
            !isFetchingCustomers &&
            customerData?.length !== 0 &&
            fetchCustomersResponseData?.totalCount !== customerData?.length ? (
              <div className="zoey-empty-page">
                <span
                  onClick={() =>
                    !isFetchingCustomers && handleLoadMoreCustomers()
                  }
                  style={theme.fontConfig.regular}
                  className="zoey-page-load-more comms-font-size-small"
                >
                  {isFetchingCustomers ? 'Loading...' : 'Load More'}
                </span>
              </div>
            ) : null}
          </>
        )}
      </span>
      <div className="sync-wapp-action-footer">
        <div className="sync-wapp-action-bar">
          <span
            style={{
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}
          >
            <span
              className="sync-wapp-selected-text comms-font-size-regular"
              style={theme.fontConfig.semiBold}
            >
              {`${selectedCustomers?.length} Customers Selected`}
            </span>
            {tabValue === 'assigned' && (
              <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                <InputLabel id="demo-select-small-label">
                  Transfer to
                </InputLabel>
                <Select
                  labelId="demo-select-small-label"
                  id="demo-select-small"
                  value={selectedTMToReplace}
                  multiple
                  sx={{ width: 300 }}
                  label="Transfer to "
                  renderValue={(selected) => (
                    <>
                      {console.log(
                        selected,
                        'SELECTED ++++==================================>'
                      )}

                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {
                          //@ts-ignore
                          selected.map((value) => (
                            <Chip
                              label={
                                //@ts-ignore
                                teamMembers.find((item) => item?.id === value)
                                  ?.name
                              }
                            />
                          ))
                        }
                      </Box>
                    </>
                  )}
                  onChange={(e) => {
                    const {
                      target: { value },
                    } = e;
                    setSelectedTMToReplace(
                      // On autofill we get a stringified value.
                      //@ts-ignore
                      typeof value === 'string' ? value.split(',') : value
                    );
                  }}
                >
                  <MenuItem value={selectedTeamMemberId}>
                    {' '}
                    <Checkbox
                      checked={selectedTMToReplace.includes(
                        selectedTeamMemberId
                      )}
                    />{' '}
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar
                        title={
                          teamMembers?.find(
                            (item) => item?.id === selectedTeamMemberId
                          )?.name
                        }
                      />
                      <span
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          marginLeft: 8,
                        }}
                      >
                        <span
                          className="comms-font-size-medium"
                          style={{ ...theme.fontConfig.regular }}
                        >
                          {
                            teamMembers?.find(
                              (item) => item?.id === selectedTeamMemberId
                            )?.name
                          }
                        </span>
                        {selectedTMToReplace?.includes(selectedTeamMemberId) ? (
                          <span
                            className="comms-font-size-regular"
                            style={{
                              ...theme.fontConfig.regular,
                              color: 'grey',
                            }}
                          >
                            {teamMembers?.find(
                              (item) => item?.id === selectedTeamMemberId
                            )?.teamCustomers?.length || 0}{' '}
                            Assigned
                          </span>
                        ) : (
                          <span
                            className="comms-font-size-regular"
                            style={{
                              ...theme.fontConfig.regular,
                              color: 'red',
                              alignItems: 'center',
                            }}
                          >
                            Removing...
                          </span>
                        )}
                      </span>
                    </div>
                  </MenuItem>
                  {teamMembers
                    ?.filter((item) => item.id !== selectedTeamMemberId)
                    .map((item) => {
                      let defaultCheckedTeamMembers =
                        customerAssignedTeamMembersMap[
                          selectedCustomers[0]?.id
                        ]?.map((item) => item.id) || [];
                      const isItemDefaultChecked =
                        defaultCheckedTeamMembers?.includes(item?.id);
                      const isItemCheckedNow = selectedTMToReplace.includes(
                        item?.id
                      );
                      let isRemoving = false;
                      let isAdding = false;
                      if (isItemDefaultChecked && !isItemCheckedNow) {
                        isRemoving = true;
                      } else if (!isItemDefaultChecked && isItemCheckedNow) {
                        isAdding = true;
                      }

                      return (
                        <MenuItem value={item?.id}>
                          {' '}
                          <Checkbox
                            checked={selectedTMToReplace.includes(item?.id)}
                          />{' '}
                          <div
                            style={{ display: 'flex', alignItems: 'center' }}
                          >
                            <Avatar title={item?.name} />
                            <span
                              style={{
                                display: 'flex',
                                flexDirection: 'column',
                                marginLeft: 8,
                              }}
                            >
                              <span
                                className="comms-font-size-medium"
                                style={{ ...theme.fontConfig.regular }}
                              >
                                {item?.name}
                              </span>
                              {isRemoving ? (
                                <span
                                  className="comms-font-size-regular"
                                  style={{
                                    ...theme.fontConfig.regular,
                                    color: 'red',
                                    alignItems: 'center',
                                  }}
                                >
                                  Removing...
                                </span>
                              ) : isAdding ? (
                                <span
                                  className="comms-font-size-regular"
                                  style={{
                                    ...theme.fontConfig.regular,
                                    color: 'green',
                                    alignItems: 'center',
                                  }}
                                >
                                  Assigning...
                                </span>
                              ) : (
                                <span
                                  className="comms-font-size-regular"
                                  style={{
                                    ...theme.fontConfig.regular,
                                    color: 'grey',
                                    alignItems: 'center',
                                  }}
                                >
                                  {item?.userType} .{' '}
                                  {item?.teamCustomers?.length || 0} Assigned
                                </span>
                              )}
                            </span>
                          </div>{' '}
                        </MenuItem>
                      );
                    })}
                </Select>
              </FormControl>
            )}
          </span>
          <button
            className="comms-font-size-regular"
            style={theme.fontConfig.semiBold}
            onClick={() => {
              const assignCustomerIds = selectedCustomers?.map(
                (item) => item.id
              );
              const assignTeamMemberIds = selectedTMToReplace;

              const existingAssignedTMsForCustomer =
                customerAssignedTeamMembersMap[selectedCustomers[0]?.id].map(
                  (item) => item?.id
                );
              const deletedTeamMemberIds: any = [];
              existingAssignedTMsForCustomer.map((item) => {
                if (!assignTeamMemberIds.includes(item)) {
                  deletedTeamMemberIds.push(item);
                }
              });

              if (tabValue === 'assigned') {
                assignTeamMemberAPI({
                  customerIds: assignCustomerIds,
                  //@ts-ignore
                  teamMemberIds: assignTeamMemberIds,
                  workspaceId,
                });
                deleteTeamMemberAPI({
                  customerIds: assignCustomerIds,
                  //@ts-ignore
                  teamMemberIds: deletedTeamMemberIds,
                  workspaceId,
                });
                setAssignedCount(assignTeamMemberIds.length);
                setRemovedCount(deletedTeamMemberIds.length);
              } else {
                assignTeamMemberAPI({
                  customerIds: assignCustomerIds,
                  teamMemberIds: [selectedTeamMemberId],
                  workspaceId,
                });
                setAssignedCount(1);
              }
            }}
            disabled={
              tabValue === 'assigned'
                ? _.isEmpty(selectedTMToReplace)
                : selectedCustomers?.length === 0
            }
          >
            {assignTeamMemberResponse?.isLoading ||
            deleteTeamMemberResponse?.isLoading ? (
              <TailSpin
                height={18}
                width={18}
                color={'#ffffff'}
                strokeWidth={2.6}
              />
            ) : tabValue === 'assigned' ? (
              `Transfer`
            ) : (
              'Assign'
            )}
          </button>
        </div>
      </div>
    </>
  ) : (
    <span
      style={{
        color: 'grey',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        flexDirection: 'column',
      }}
    >
      {' '}
      {/* <InfoOutlinedIcon /> */}
      <img
        src={SHARED_SVGS.InfoIcon}
        style={{ width: '24px', height: '24px' }}
      ></img>
      <div
        className="comms-font-size-medium"
        style={{
          ...theme.fontConfig.regular,
          textAlign: 'center',
          marginTop: 8,
        }}
      >
        {' '}
        Select a team member to view <br /> assign customer{' '}
      </div>
    </span>
  );
};

const Input = ({
  theme,
  updateName,
}: {
  theme: any;
  updateName: (val: string) => any;
}) => {
  const [val, setVal] = useState('');
  const [showInput, setShowInput] = useState(false);
  return (
    <div
      style={{
        display: 'flex',
        gap: 10,
      }}
    >
      {showInput ? (
        <>
          <input
            style={{
              border: '1px solid #d0cfcf',
              borderRadius: 6,
              width: '100%',
              background: 'inherit',
              padding: 4,
              paddingTop: 2,
              paddingBottom: 2,
            }}
            className="comms-font-size-small"
            onChange={(e) => {
              setVal(e?.target.value);
            }}
            value={val}
          />
          <COMMS_SVGS.DoneTick
            width={18}
            onClick={() => updateName(val)}
            style={{ cursor: 'pointer' }}
          />
          <COMMS_SVGS.CloseCross
            width={15}
            onClick={() => setShowInput(false)}
            style={{ cursor: 'pointer' }}
          />
        </>
      ) : (
        <span
          className="comms-font-size-regular "
          style={{
            ...theme.fontConfig.regular,
            color: '#34a7e8',
            cursor: 'pointer',
            textDecorationLine: 'underline',
          }}
          onClick={() => setShowInput(true)}
        >
          Add Name
        </span>
      )}
    </div>
  );
};
