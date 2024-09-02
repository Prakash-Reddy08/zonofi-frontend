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
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { TailSpin } from 'react-loader-spinner';
import _, { isUndefined } from 'lodash';
import {
  Box,
  Button,
  Checkbox,
  Chip,
  ClickAwayListener,
  FormControl,
  Grow,
  InputLabel,
  ListItemText,
  MenuItem,
  MenuList,
  Paper,
  Popover,
  Popper,
  Select,
  Tab,
  Tabs,
  Tooltip,
  TooltipProps,
} from '@mui/material';
import { triggerToast } from '@zonofi/seller-design-system';
import { Avatar } from '../avatar/avatar';
import Popup from 'reactjs-popup';
import { styled } from '@mui/system';
import { tooltipClasses } from '@mui/material/Tooltip';
// import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';

function toTitleCase(str = '') {
  return str.replace(/\w\S*/g, function (txt) {
    return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase();
  });
}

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
  customerSearchText: string;
  setCustomerSearchText: (val: string) => void;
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
  customerSearchText,
  setCustomerSearchText,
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
    setCustomerSearchText('');
  }, [tabValue, selectedTeamMemberId]);

  React.useEffect(() => {
    if (
      assignTeamMemberResponse?.isSuccess &&
      deleteTeamMemberResponse?.isSuccess
    ) {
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
  }, [assignTeamMemberResponse, deleteTeamMemberResponse]);

  // React.useEffect(() => {
  //   if (deleteTeamMemberResponse?.isSuccess) {
  //     setSelectedTMToReplace([]);
  //     triggerToast({
  //       title: `${removedCount} Team Members Removed Successfully`,
  //       body: `${removedCount} Team Members have been successfully removed from ${selectedCustomers[0]?.name}`,
  //       orderId: undefined,
  //       inviteId: undefined,
  //       notificationType: NotificationTypeEnum?.TEXT,
  //       channelId: undefined,
  //       poFileId: undefined,
  //       orderType: undefined,
  //     });
  //   }
  // }, [deleteTeamMemberResponse]);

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

    location: {
      name: 'Location',
    },
    assignedTo: {
      name: 'Assigned to',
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
        tabValue === 'unassigned' && setSelectedCustomers([]);
      } else {
        tabValue === 'unassigned' && setSelectedCustomers(customerData ?? []);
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

  const [open, setOpen] = React.useState(false);
  const anchorRef = React.useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event: Event | React.SyntheticEvent) => {
    if (
      anchorRef.current &&
      anchorRef.current.contains(event.target as HTMLElement)
    ) {
      return;
    }

    setOpen(false);
  };

  function handleListKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Tab') {
      event.preventDefault();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  }

  // return focus to the button when we transitioned from !open -> open
  const prevOpen = React.useRef(open);
  React.useEffect(() => {
    if (prevOpen.current === true && open === false) {
      anchorRef.current!.focus();
    }

    prevOpen.current = open;
  }, [open]);

  const getRowCellDataMap = (data: AssignedCustomer[]) => {
    return data?.map((item, index) => {
      const isSelected = selectedCustomers?.find(
        (user) => user?.id === item?.id
      );

      const currentCustomerAlreadyAssignedTeamMembers =
        customerAssignedTeamMembersMap[item?.id] || [];

      const LightTooltip = styled(({ className, ...props }: TooltipProps) => (
        <Tooltip {...props} classes={{ popper: className }} />
      ))(({ theme }) => ({
        [`& .${tooltipClasses.tooltip}`]: {
          backgroundColor: 'white',
          color: 'black',
          boxShadow: '0px 3px 12px #0000001F',

          // boxShadow: theme.shadows[1],
        },
      }));

      return {
        sNo: {
          title: (
            <span
              className="comms-font-size-regular"
              style={{ ...theme.fontConfig.regular, color: '#1D1D22' }}
            >
              {(index + 1)?.toString()}
            </span>
          ),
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
        customerName: (
          <span style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              className="comms-font-size-regular"
              style={{ ...theme.fontConfig.regular, color: '#1D1D22' }}
            >
              {item?.name || '-'}
            </span>
            <span
              className="comms-font-size-small"
              style={{ ...theme.fontConfig.regular, color: 'grey' }}
            >
              {item?.phone ? `+91-${item?.phone.substring(3)}` : '-'}
            </span>
          </span>
        ),
        mobileNumber: (
          <span
            className="comms-font-size-regular"
            style={{ ...theme.fontConfig.regular, color: '#1D1D22' }}
          >
            {item?.phone ? `+${item?.phone}` : '-'}
          </span>
        ),
        location: (
          <span
            className="comms-font-size-regular"
            style={{ ...theme.fontConfig.regular, color: '#1D1D22' }}
          >
            {item?.state ? `${toTitleCase(item?.state?.toLowerCase())}` : '-'}
          </span>
        ),
        assignedTo: currentCustomerAlreadyAssignedTeamMembers.length ? (
          <span
            className="comms-font-size-regular"
            style={{ ...theme.fontConfig.regular }}
          >
            {currentCustomerAlreadyAssignedTeamMembers.length <= 1
              ? `${currentCustomerAlreadyAssignedTeamMembers[0]?.name}`
              : `${currentCustomerAlreadyAssignedTeamMembers[0]?.name}, `}
            {currentCustomerAlreadyAssignedTeamMembers.length > 1 && (
              <span
                style={{
                  ...theme.fontConfig.regular,
                  color: '#32A7E8',
                }}
              >
                <LightTooltip
                  sx={{ minWidth: 100 }}
                  title={
                    <span
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        padding: 8,
                      }}
                    >
                      {currentCustomerAlreadyAssignedTeamMembers
                        ?.filter((item, index) => index !== 0)
                        ?.map((item) => (
                          <span
                            style={{
                              ...theme.fontConfig.regular,
                              color: '#000000',
                            }}
                            className="comms-font-size-regular"
                          >
                            {item.name}
                          </span>
                        ))}
                    </span>
                  }
                >
                  <span
                    onClick={handleToggle}
                    ref={anchorRef}
                    key={item.id}
                    style={{ textDecoration: 'underline', cursor: 'pointer' }}
                  >
                    +{currentCustomerAlreadyAssignedTeamMembers.length - 1}{' '}
                  </span>
                </LightTooltip>

                {/* <Popover
                  id={item?.id}
                  open={open}
                  anchorEl={anchorRef?.current}
                  onClose={() => {}}
                  anchorOrigin={{
                    vertical: 'bottom',
                    horizontal: 'left',
                  }}
                >
                  This is a test
                </Popover> */}
                {/* <Popper
                  open={open}
                  anchorEl={anchorRef.current}
                  role={undefined}
                  placement="bottom-start"
                  transition
                  disablePortal
                  style={{ zIndex: 999999999999999999999 }}
                >
                  {({ TransitionProps, placement }) => (
                    <Grow
                      {...TransitionProps}
                      style={{
                        transformOrigin:
                          placement === 'bottom-start'
                            ? 'left top'
                            : 'left bottom',
                      }}
                    >
                      <Paper>
                        <ClickAwayListener onClickAway={handleClose}>
                          <MenuList
                            autoFocusItem={open}
                            id="composition-menu"
                            aria-labelledby="composition-button"
                            onKeyDown={handleListKeyDown}
                          >
                            {currentCustomerAlreadyAssignedTeamMembers
                              ?.filter((item, index) => index !== 0)
                              ?.map((item) => {
                                return (
                                  <MenuItem
                                    onClick={(e) => {
                                      // handleClose(e);
                                    }}
                                    className="comms-font-size-regular"
                                    sx={{
                                      '&.MuiMenuItem-root:hover': {
                                        background:
                                          '#DCF0FB 0% 0% no-repeat padding-box',
                                      },
                                      ...theme.fontConfig.regular,
                                    }}
                                  >
                                    {item.name}
                                    {console.log('IS MY POPUP OPEN', open)}
                                  </MenuItem>
                                );
                              })}
                          </MenuList>
                        </ClickAwayListener>
                      </Paper>
                    </Grow>
                  )}
                </Popper> */}
              </span>
            )}
          </span>
        ) : (
          <span>-</span>
        ),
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
          TabIndicatorProps={{
            sx: {
              color: '#32A7E8',
              backgroundColor: '#32A7E8',
            },
          }}
        >
          <Tab
            value="assigned"
            className="comms-font-size-medium"
            sx={{
              '&.MuiTab-root.Mui-selected': {
                color: '#32A7E8',
              },
            }}
            label={
              <span
                style={{
                  textTransform: 'none',
                  ...theme.fontConfig.semiBold,
                }}
              >
                Assigned Customers
              </span>
            }
          />

          <Tab
            value="unassigned"
            className="comms-font-size-medium"
            sx={{
              '&.MuiTab-root.Mui-selected': {
                color: '#32A7E8',
              },
            }}
            label={
              <span
                style={{
                  textTransform: 'none',
                  ...theme.fontConfig.semiBold,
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
            data={getRowCellDataMap(
              customersList.filter((item) =>
                item?.name
                  ? item?.name
                      ?.toLowerCase()
                      .includes(customerSearchText.toLowerCase())
                  : !_.isEmpty(customerSearchText)
                  ? false
                  : true
              ) ?? []
            )}
          />
        ) : (
          <>
            <AllInclusiveTable
              columns={columns}
              data={getRowCellDataMap(
                customerData.filter((item) =>
                  item?.name
                    ? item?.name
                        ?.toLowerCase()
                        .includes(customerSearchText.toLowerCase())
                    : !_.isEmpty(customerSearchText)
                    ? false
                    : true
                ) ?? []
              )}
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
                  style={{
                    ...theme.fontConfig.regular,
                    borderColor: '#32A7E8',
                    marginBottom: 8,
                  }}
                  className="zoey-page-load-more comms-font-size-small"
                >
                  {isFetchingCustomers ? 'Loading...' : 'Load More'}
                </span>
              </div>
            ) : null}
          </>
        )}
      </span>
      {selectedCustomers?.length !== 0 && (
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
                style={
                  selectedCustomers.length !== 0
                    ? { ...theme.fontConfig.semiBold }
                    : { visibility: 'hidden' }
                }
              >
                {tabValue === 'assigned'
                  ? `Transfer ${selectedCustomers?.length} Customer to `
                  : `Assign ${selectedCustomers?.length} Customer to `}
              </span>
              {tabValue === 'assigned' && (
                <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
                  <InputLabel id="demo-select-small-label">
                    Select team members
                  </InputLabel>
                  <Select
                    labelId="demo-select-small-label"
                    id="demo-select-small"
                    value={selectedTMToReplace}
                    multiple
                    disabled={selectedCustomers.length === 0}
                    sx={
                      selectedCustomers?.length === 0
                        ? { cursor: 'not-allowed', width: 300 }
                        : { width: 300 }
                    }
                    label="Select team members"
                    renderValue={(selected) => (
                      <>
                        <Box
                          sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}
                        >
                          {selected[0] && (
                            <Chip
                              label={
                                //@ts-ignore
                                teamMembers.find(
                                  (item) => item?.id === selected[0]
                                )?.name
                              }
                            />
                          )}
                          {selected[1] && (
                            <Chip
                              label={
                                //@ts-ignore
                                teamMembers.find(
                                  (item) => item?.id === selected[1]
                                )?.name
                              }
                            />
                          )}
                          {selected[2] && (
                            <span
                              className="comms-font-size-regular"
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                ...theme.fontConfig.regular,
                              }}
                            >
                              +{selected.length - 2}
                            </span>
                          )}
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
                      {selectedTMToReplace.includes(selectedTeamMemberId) ? (
                        <img
                          style={{ marginRight: 12 }}
                          src={COMMS_SVGS.CheckboxCheckedSVG}
                        />
                      ) : (
                        <img
                          style={{ marginRight: 12 }}
                          src={COMMS_SVGS.CheckboxUncheckedSVG}
                        />
                      )}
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
                            className="comms-font-size-regular"
                            style={{
                              ...theme.fontConfig.regular,
                              color: '#414854',
                            }}
                          >
                            {
                              teamMembers?.find(
                                (item) => item?.id === selectedTeamMemberId
                              )?.name
                            }
                          </span>
                          {selectedTMToReplace?.includes(
                            selectedTeamMemberId
                          ) ? (
                            <span
                              className="comms-font-size-small"
                              style={{
                                ...theme.fontConfig.regular,
                                color: '#8590A2',
                              }}
                            >
                              {teamMembers?.find(
                                (item) => item?.id === selectedTeamMemberId
                              )?.teamCustomers?.length || 0}{' '}
                              Assigned
                            </span>
                          ) : (
                            <span
                              className="comms-font-size-small"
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
                            {selectedTMToReplace.includes(item?.id) ? (
                              <img
                                style={{ marginRight: 12 }}
                                src={COMMS_SVGS.CheckboxCheckedSVG}
                              />
                            ) : (
                              <img
                                style={{ marginRight: 12 }}
                                src={COMMS_SVGS.CheckboxUncheckedSVG}
                              />
                            )}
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
                                  className="comms-font-size-regular"
                                  style={{
                                    ...theme.fontConfig.regular,
                                    color: '#414854',
                                  }}
                                >
                                  {item?.name}
                                </span>
                                {isRemoving ? (
                                  <span
                                    className="comms-font-size-small"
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
                                    className="comms-font-size-small"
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
                                    className="comms-font-size-small"
                                    style={{
                                      ...theme.fontConfig.regular,
                                      alignItems: 'center',
                                      color: '#8590A2',
                                    }}
                                  >
                                    {item?.userType}{' '}
                                    <span
                                      style={{
                                        marginRight: 4,
                                        fontWeight: '800',
                                      }}
                                    >
                                      &#183;
                                    </span>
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
      )}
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
