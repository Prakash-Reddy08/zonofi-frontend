import {
  ChannelTypeEnum,
  ThreadsFitlers,
  dispatch,
  getAppliedThreadsFilter,
  getThreadTabNavigationValue,
  getWorkspaceId,
  threadsFiltersInitialState,
  updateAppliedThreadsFitler,
  updateCurrentChannel,
  useAppSelector,
  useGetThreadsListMutation,
  useGetThreadFiltersMutation,
  GroupData,
} from '@zonofi/seller-rtk-store';
import { ThemeContext, Avatar, SHARED_SVGS } from '@zonofi/shared';
import React, {
  MouseEvent,
  SyntheticEvent,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import Tab from '@mui/material/Tab';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import { isArray, isNull, isPlainObject } from 'lodash';
import { DropDownFilter } from '../components/DropDownFilters';
import { theme } from '@zonofi/common';
import ThreadSegmentRouteFilter from '../components/thread-segment-route-filter/thread-segment-route-filter';
import { ZoInputText } from '@zonofi/zo-components';
import { fontWeight } from '@mui/system';
import { Divider } from 'react-native-paper';

const tabsData = [
  { label: 'Channel Type', value: '' },
  { label: 'Transaction Status', value: 'Transaction Status' },
  { label: 'Team Members', value: 'Team Members', appliedText: 'teamMember' },
  { label: 'Routes', value: 'Routes', appliedText: 'routes' },
  {
    label: 'Customer Segments',
    value: 'Customer Segments',
    appliedText: 'customerSegment',
  },
  {
    label: 'Customer Life Cycle',
    value: 'Customer Life Cycle',
    appliedText: 'Customer Life Cycle',
  },
  {
    label: 'Dynamic Segments',
    value: 'Dynamic Segments',
    appliedText: 'Dynamic Segments',
  },
  { label: "CFA's", value: "CFA's", appliedText: 'cfaList' },
  { label: 'Divisions', value: 'Divisions', appliedText: 'divisionList' },
  { label: 'Others', value: 'Others', appliedText: 'others' },
];

const commonStyles = {
  className: 'threads-filter-tab comms-font-size-regular',
  style: { ...theme.fontConfig.semiBold, fontWeight: 500, alignItems: 'start' },
  sx: {
    padding: '12px 16px',
    minHeight: 'auto',
    color: '#454545',

    '&.Mui-selected': {
      color: '#32A7E8',
      alignItems: 'start',
      backgroundColor: '#EBF6FD',
    },
    '&:hover': {
      backgroundColor: '#EBF6FD',
    },
  },
};

const otherFilter = {
  Type: ['New Customers'],
  Status: ['Locked', 'UnLocked'],
  Dispatch: ['Sent'],
  Whatsapp: ['Active', 'Disabled'],
};

export const useThreadsFilter = () => {
  const { theme } = useContext(ThemeContext);
  const [localSearchKey, setLocalSearchkey] = useState('');

  const workspaceId = useAppSelector(getWorkspaceId);
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);
  const appliedFilters = useAppSelector(getAppliedThreadsFilter);

  const [selectedFilterTab, setSelectedFilterTab] = useState('');
  const [localAppliedFilters, setLocalAppliedFilters] =
    useState<ThreadsFitlers>(threadsFiltersInitialState);

  const [listThreadFilters, listThreadFiltersResponse] =
    useGetThreadFiltersMutation();

  const [applyThreadFilter, applyThreadFilterResponse] =
    useGetThreadsListMutation();

  const handleChange = (event: SyntheticEvent, newValue: string) => {
    setSelectedFilterTab(newValue);
  };

  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const handleToggleChecked = (
    type:
      | 'Routes'
      | 'Customer Segments'
      | 'Dynamic Segments'
      | 'Customer Life Cycle',
    id: string,
    checked: boolean
  ) => {
    setLocalAppliedFilters((prev) => {
      if (type === 'Routes') {
        const updatedRoutes = checked
          ? [...prev.routes, id]
          : prev.routes.filter((item) => item !== id);
        return { ...prev, routes: updatedRoutes };
      } else if (type === 'Customer Segments') {
        const updatedSegments = checked
          ? [...prev.customerSegment, id]
          : prev.customerSegment.filter((item) => item !== id);
        return { ...prev, customerSegment: updatedSegments };
      } else if (type === 'Customer Life Cycle') {
        const updatedCustomerLifeCycle = checked
          ? [...(prev.customerLifeCycle || []), id]
          : prev.customerLifeCycle?.filter((item) => item !== id);
        return { ...prev, customerLifeCycle: updatedCustomerLifeCycle };
      } else if (type === 'Dynamic Segments') {
        const updateDynamicSegments = checked
          ? [...(prev.dynamicSegment || []), id]
          : prev.dynamicSegment?.filter((item) => item !== id);
        return { ...prev, dynamicSegment: updateDynamicSegments };
      }
      return prev;
    });
  };
  const filterRoutesByName = (
    node: any,
    searchKey: string
  ): any | undefined => {
    const normalizedSearch = searchKey.toLowerCase();

    const filteredChildren: Record<string, any> = {};

    for (const [childName, childNode] of Object.entries(node?.children || {})) {
      // Check if the current child name matches the search
      const nameMatches = childName.toLowerCase().includes(normalizedSearch);

      // Recursively check if any of this child’s descendants match
      const filteredChild = filterRoutesByName(childNode, searchKey);

      if (nameMatches || filteredChild) {
        // Keep this child — either it matches or has matching descendants
        filteredChildren[childName] = filteredChild || childNode;
      }
    }

    if (Object.keys(filteredChildren).length > 0) {
      return {
        ...node,
        children: filteredChildren,
      };
    }

    return undefined;
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  const tabs = useMemo(() => {
    if (listThreadFiltersResponse?.isSuccess) {
      switch (threadTabNavigationValue) {
        case ChannelTypeEnum.CUSTOMERTHREAD:
          return tabsData.map((tab) => (
            <Tab
              key={tab.value}
              label={
                <span className="tab-label">
                  {tab.label}
                  {tab.appliedText
                    ? (localAppliedFilters as any)[tab.appliedText]?.length >
                        0 && (
                        <span className="tab-label-badge">
                          {(localAppliedFilters as any)[tab.appliedText]
                            ?.length || 0}{' '}
                        </span>
                      )
                    : // Calculate the total and render only if greater than 0
                      (() => {
                        const totalCount = Object.values(
                          localAppliedFilters?.transactionStatus || {}
                        ).reduce(
                          (sum, eachArray) => sum + (eachArray?.length || 0),
                          0
                        );
                        return totalCount > 0 ? (
                          <span className="tab-label-badge">{totalCount}</span>
                        ) : null;
                      })()}
                </span>
              }
              value={tab.value}
              {...commonStyles}
            />
          ));
        case ChannelTypeEnum.ISSUETHREAD:
          return [
            <Tab
              label="Transaction Type"
              value=""
              className="threads-filter-tab comms-font-size-regular"
              style={{ ...theme.fontConfig.semiBold, alignItems: 'start' }}
              sx={{
                '&.Mui-selected': {
                  color: '#32A7E8',
                  alignItems: 'start',
                  backgroundColor: '#EBF6FD',
                },
                '&:hover': {},
              }}
            />,
            <Tab
              label="Customers"
              className="threads-filter-tab comms-font-size-regular"
              style={{ ...theme.fontConfig.semiBold, alignItems: 'start' }}
              sx={{
                '&.Mui-selected': {
                  color: '#32A7E8',
                  alignItems: 'start',
                  backgroundColor: '#EBF6FD',
                },
                '&:hover': {},
              }}
            />,
          ];
        case ChannelTypeEnum.GROUPTHREAD:
          return [];
        default:
          return [];
      }
    }
    return [];
  }, [
    listThreadFiltersResponse,
    threadTabNavigationValue,
    localAppliedFilters,
  ]);

  const onClickCheckboxTransaction = (
    item: string,
    key: string,
    text: string
  ) => {
    setLocalAppliedFilters((prevState) => {
      let selectedTransactionStatuses: string[] = [
        ...(prevState?.[text]?.[key] ?? []),
      ];
      if (selectedTransactionStatuses?.find((i) => i === item)) {
        selectedTransactionStatuses = selectedTransactionStatuses?.filter(
          (i) => i !== item
        );
      } else {
        item && selectedTransactionStatuses?.push(item);
      }
      return {
        ...prevState,
        [text]: {
          ...prevState?.[text],
          [key]: selectedTransactionStatuses.filter((i) => i),
        },
      };
    });
  };
  const onClickCheckbox = (item: string, key: string) => {
    setLocalAppliedFilters((prevState) => {
      let selectedTransactionStatuses: string[] = [...prevState?.[key]];
      if (selectedTransactionStatuses?.find((i) => i === item)) {
        selectedTransactionStatuses = selectedTransactionStatuses?.filter(
          (i) => i !== item
        );
      } else {
        selectedTransactionStatuses?.push(item);
      }

      return {
        ...prevState,

        [key]: selectedTransactionStatuses,
      };
    });
  };

  const onClickCheckboxTeamMember = (member: {
    inviteId: string;
    employeeName?: string | undefined;
    employeeCode: string;
  }) => {
    setLocalAppliedFilters((prevState) => {
      let teamMember: string[] = [...prevState?.teamMember];
      if (teamMember?.find((i) => i === member?.inviteId)) {
        teamMember = teamMember?.filter((i) => i !== member?.inviteId);
      } else {
        teamMember?.push(member?.inviteId);
      }
      return {
        ...prevState,
        teamMember,
      };
    });
  };

  const toggleSelectedSegments = (
    type: 'routes' | 'customerSegment',
    id: string,
    select: boolean
  ) => {
    setLocalAppliedFilters((prev) => {
      const currentIds = prev[type] || [];

      const updatedIds = select
        ? [...currentIds, id]
        : currentIds.filter((currentId) => currentId !== id);

      return { ...prev, [type]: updatedIds };
    });
  };

  const onClickCheckboxIssueThreadTransaction = (status: string) => {
    setLocalAppliedFilters((prevState) => {
      let issueThreadTransaction: string[] = [
        ...prevState?.issueThreadTransaction,
      ];
      if (issueThreadTransaction?.find((i) => i === status)) {
        issueThreadTransaction = issueThreadTransaction?.filter(
          (i) => i !== status
        );
      } else {
        issueThreadTransaction?.push(status);
      }
      return {
        ...prevState,
        issueThreadTransaction,
      };
    });
  };

  const onClickCheckboxCustomer = (selectedCustomer: {
    inviteId: string;
    distributorCode: string;
    name: string;
  }) => {
    setLocalAppliedFilters((prevState) => {
      let customer: string[] = [...prevState?.customer];
      if (customer?.find((i) => i === selectedCustomer?.inviteId)) {
        customer = customer?.filter((i) => i !== selectedCustomer?.inviteId);
      } else {
        customer?.push(selectedCustomer?.inviteId);
      }
      return {
        ...prevState,
        customer,
      };
    });
  };

  const getCfaFilter = useMemo(() => {
    let result: any[] = [];
    if (
      listThreadFiltersResponse?.isSuccess &&
      listThreadFiltersResponse?.data?.cfas
    ) {
      let cfaListRes = listThreadFiltersResponse?.data?.cfas;
      result = cfaListRes
        ?.filter((eachCfa) => !isNull(eachCfa?.name))
        ?.map((eachCfa) => {
          const isSelected = localAppliedFilters?.cfaList?.find(
            (i) => i === eachCfa?.id
          );
          return (
            <div
              className="thread-filter-list-item"
              onClick={() => onClickCheckbox(eachCfa?.id, 'cfaList')}
            >
              <img
                alt="checkbox"
                className="thread-filter-item-checkbox"
                src={
                  isSelected
                    ? COMMS_SVGS.CheckboxCheckedSVG
                    : COMMS_SVGS.CheckboxUncheckedSVG
                }
              />
              <Avatar size={24} title={eachCfa?.name || ''} />
              <span
                style={theme.fontConfig.regular}
                className="comms-font-size-regular"
              >
                {eachCfa?.name}
              </span>
            </div>
          );
        });
    }
    return result;
  }, [
    listThreadFiltersResponse,
    localAppliedFilters?.cfaList,
    appliedFilters?.cfaList,
  ]);

  const getDivisionFilter = useMemo(() => {
    let result: any[] = [];
    if (
      listThreadFiltersResponse?.isSuccess &&
      listThreadFiltersResponse?.data?.divisions
    ) {
      let divisionListRes = listThreadFiltersResponse?.data?.divisions;
      result = divisionListRes
        ?.filter((eachDivision) => !isNull(eachDivision?.name))
        ?.map((eachDivision) => {
          const isSelected = localAppliedFilters?.divisionList?.find(
            (i) => i === eachDivision?.id
          );
          return (
            <div
              className="thread-filter-list-item"
              onClick={() => onClickCheckbox(eachDivision?.id, 'divisionList')}
            >
              <img
                alt="checkbox"
                className="thread-filter-item-checkbox"
                src={
                  isSelected
                    ? COMMS_SVGS.CheckboxCheckedSVG
                    : COMMS_SVGS.CheckboxUncheckedSVG
                }
              />
              <Avatar size={24} title={eachDivision?.name || ''} />
              <span
                style={theme.fontConfig.regular}
                className="comms-font-size-regular"
              >
                {eachDivision?.name}
              </span>
            </div>
          );
        });
    }
    return result;
  }, [
    listThreadFiltersResponse,
    localAppliedFilters?.divisionList,
    appliedFilters?.divisionList,
  ]);

  const getChannelType = useMemo(() => {
    if (
      listThreadFiltersResponse?.isSuccess &&
      listThreadFiltersResponse?.data?.channelType
    ) {
      let channelType = listThreadFiltersResponse?.data?.channelType;
      channelType?.filter((eachChannel) => {
        const isSelected = localAppliedFilters?.channelType?.find(
          (i) => i === eachChannel
        );
        return (
          <div
            className="thread-filter-list-item"
            onClick={() => onClickCheckbox(eachChannel, 'channelType')}
          >
            <img
              alt="checkbox"
              className="thread-filter-item-checkbox"
              src={
                isSelected
                  ? COMMS_SVGS.CheckboxCheckedSVG
                  : COMMS_SVGS.CheckboxUncheckedSVG
              }
            />

            <span
              style={theme.fontConfig.regular}
              className="comms-font-size-regular"
            >
              {eachChannel}
            </span>
          </div>
        );
      });
    }
    return [];
  }, [
    listThreadFiltersResponse,
    localAppliedFilters?.channelType,
    appliedFilters?.channelType,
  ]);

  const getTeamMembersFilters = useMemo(() => {
    let result: any[] = [];
    if (
      listThreadFiltersResponse?.isSuccess &&
      listThreadFiltersResponse?.data?.members
    ) {
      let members = listThreadFiltersResponse?.data?.members;
      result = members
        ?.filter((member) => !isNull(member?.employeeName))
        ?.map((member) => {
          const isSelected = localAppliedFilters?.teamMember?.find(
            (i) => i === member?.inviteId
          );
          return (
            <div
              className="thread-filter-list-item"
              onClick={() => onClickCheckboxTeamMember(member)}
            >
              <img
                alt="checkbox"
                className="thread-filter-item-checkbox"
                src={
                  isSelected
                    ? COMMS_SVGS.CheckboxCheckedSVG
                    : COMMS_SVGS.CheckboxUncheckedSVG
                }
              />
              <Avatar
                size={24}
                title={member?.employeeName || member?.employeeCode || ''}
              />
              <span
                style={theme.fontConfig.regular}
                className="comms-font-size-regular"
              >
                {member?.employeeName || member?.employeeCode || ''}
              </span>
            </div>
          );
        });
    }
    return result;
  }, [
    listThreadFiltersResponse,
    localAppliedFilters?.teamMember,
    appliedFilters?.teamMember,
  ]);

  const noDataElement = (
    <div className="threads-filter-empty-popup">
      <span
        style={{ ...theme.fontConfig.regular }}
        className="comms-font-size-regular"
      >
        No filters found
      </span>
    </div>
  );

  const getCustomersFilters = useMemo(() => {
    let result: any[] = [];
    if (
      listThreadFiltersResponse?.isSuccess &&
      listThreadFiltersResponse?.data?.customers
    ) {
      let customers = listThreadFiltersResponse?.data?.customers;
      result = customers
        ?.filter((customer) => !isNull(customer?.name))
        ?.map((customer) => {
          const isSelected = localAppliedFilters?.customer?.find(
            (i) => i === customer?.inviteId
          );
          return (
            <div
              className="thread-filter-list-item"
              onClick={() => onClickCheckboxCustomer(customer)}
            >
              <img
                alt="checkbox"
                className="thread-filter-item-checkbox"
                src={
                  isSelected
                    ? COMMS_SVGS.CheckboxCheckedSVG
                    : COMMS_SVGS.CheckboxUncheckedSVG
                }
              />
              <Avatar size={24} title={customer?.name || ''} />
              <span
                style={theme.fontConfig.regular}
                className="comms-font-size-regular"
              >
                {customer?.name}
              </span>
            </div>
          );
        });
    }
    return result;
  }, [
    listThreadFiltersResponse,
    localAppliedFilters?.customer,
    appliedFilters?.customer,
  ]);

  useEffect(() => {
    setLocalSearchkey('');
  }, [selectedFilterTab]);

  useEffect(() => {
    if (
      listThreadFiltersResponse?.isSuccess &&
      listThreadFiltersResponse?.data?.channelType
    ) {
      setLocalAppliedFilters((prev) => ({
        ...prev,
        channelType: ['C', 'WAHA', 'WAGR'],
      }));
    }
  }, [listThreadFiltersResponse]);

  const getTransactionTypeFilters = useMemo(() => {
    let result: any[] = [];
    if (
      listThreadFiltersResponse?.isSuccess &&
      listThreadFiltersResponse?.data?.transactionType
    ) {
      if (
        threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD &&
        isArray(listThreadFiltersResponse?.data?.transactionType)
      ) {
        let statuses = listThreadFiltersResponse?.data?.transactionType;
        result = (statuses as string[])?.map((status) => {
          const isSelected = localAppliedFilters?.issueThreadTransaction?.find(
            (i: string) => i === status
          );
          return (
            <div
              className="thread-filter-list-item"
              onClick={() => onClickCheckboxIssueThreadTransaction(status)}
            >
              <img
                alt="checkbox"
                className="thread-filter-item-checkbox"
                src={
                  isSelected
                    ? COMMS_SVGS.CheckboxCheckedSVG
                    : COMMS_SVGS.CheckboxUncheckedSVG
                }
              />
              <span
                style={theme.fontConfig.regular}
                className="comms-font-size-regular"
              >
                {status}
              </span>
            </div>
          );
        });
      }
    }
    return result;
  }, [
    listThreadFiltersResponse,
    localAppliedFilters?.issueThreadTransaction,
    appliedFilters?.issueThreadTransaction,
  ]);

  const renderFilters = () => {
    if (threadTabNavigationValue === ChannelTypeEnum.CUSTOMERTHREAD) {
      switch (selectedFilterTab) {
        case '':
          return (
            <div>
              <div className="thread-filter-teamMember-dropdown">
                {getChannelType}
              </div>
            </div>
          );
          return <></>;
        case 'Transaction Status':
          if (
            listThreadFiltersResponse?.data?.status &&
            isPlainObject(listThreadFiltersResponse?.data?.status)
          ) {
            let statusesObj =
              listThreadFiltersResponse?.data?.statusFilter || {};
            return (
              <div>
                <div className="thread-filter-teamMember-dropdown">
                  <DropDownFilter
                    statusesObj={statusesObj}
                    localAppliedFilters={localAppliedFilters}
                    text="transactionStatus"
                    onClickCheckboxTransaction={onClickCheckboxTransaction}
                  />
                </div>
              </div>
            );
          }
          return <></>;
        case 'Others':
          return (
            <div>
              <div className="thread-filter-teamMember-dropdown">
                <DropDownFilter
                  statusesObj={otherFilter}
                  localAppliedFilters={localAppliedFilters}
                  text="others"
                  onClickCheckboxTransaction={onClickCheckboxTransaction}
                />
              </div>
            </div>
          );
          return <></>;
        case 'Team Members':
          if (listThreadFiltersResponse?.data?.members) {
            return (
              <div>
                <div className="thread-filter-teamMember-dropdown">
                  {getTeamMembersFilters}
                </div>
              </div>
            );
          }
          return <></>;
        case "CFA's":
          return (
            <div>
              <div className="thread-filter-teamMember-dropdown">
                {getCfaFilter}
              </div>
            </div>
          );
        case 'Divisions':
          return (
            <div>
              <div className="thread-filter-teamMember-dropdown">
                {getDivisionFilter}
              </div>
            </div>
          );

        case 'Routes':
          if (listThreadFiltersResponse?.data?.routes) {
            let searchFilterRoute: GroupData =
              listThreadFiltersResponse?.data?.routes;
            if (localSearchKey) {
              searchFilterRoute = filterRoutesByName(
                listThreadFiltersResponse?.data?.routes,
                localSearchKey
              );
            }

            return (
              <div className="thread-segment-route-filter">
                <ZoInputText
                  name={'Routes'}
                  value={localSearchKey}
                  inputFieldProps={{
                    onChange: (e) => {
                      setLocalSearchkey(e?.target.value);
                    },
                    style: {
                      height: 14,
                    },
                  }}
                  startAdornment={<img src={SHARED_SVGS?.searchIcon} />}
                  onBlur={() => {}}
                  placeholder="Search Channel or Folder"
                />
                <Divider
                  style={{
                    width: '100%',
                    backgroundColor: '#d9d9d9',
                    margin: 'auto',
                    marginTop: 8,
                  }}
                />
                {searchFilterRoute
                  ? Object.entries(searchFilterRoute)?.map(([key, val]) => (
                      <ThreadSegmentRouteFilter
                        node={val}
                        nodeName={key}
                        selectedChannelIds={localAppliedFilters?.routes}
                        toggleChecked={(id, checked) =>
                          handleToggleChecked('Routes', id, checked)
                        }
                      />
                    ))
                  : noDataElement}
              </div>
            );
          }
          return noDataElement;

        case 'Customer Segments':
          if (listThreadFiltersResponse?.data?.customerSegment) {
            let searchFilterSegment: GroupData =
              listThreadFiltersResponse?.data?.customerSegment;

            console.log('searchFilterSegement : ', searchFilterSegment);
            if (localSearchKey) {
              searchFilterSegment = filterRoutesByName(
                listThreadFiltersResponse?.data?.customerSegment,
                localSearchKey
              );
            }

            return (
              <div className="thread-segment-route-filter">
                <ZoInputText
                  name={'Segment'}
                  value={localSearchKey}
                  inputFieldProps={{
                    onChange: (e) => {
                      setLocalSearchkey(e?.target.value);
                    },
                    style: {
                      height: 14,
                    },
                  }}
                  startAdornment={<img src={SHARED_SVGS?.searchIcon} />}
                  onBlur={() => {}}
                  placeholder="Search Channel or Folder"
                />
                <Divider
                  style={{
                    width: '100%',
                    backgroundColor: '#d9d9d9',
                    margin: 'auto',
                    marginTop: 8,
                  }}
                />
                {searchFilterSegment
                  ? Object.entries(searchFilterSegment)?.map(([key, val]) => (
                      <ThreadSegmentRouteFilter
                        node={val}
                        nodeName={key}
                        selectedChannelIds={
                          localAppliedFilters?.customerSegment
                        }
                        toggleChecked={(id, checked) =>
                          handleToggleChecked('Customer Segments', id, checked)
                        }
                      />
                    ))
                  : noDataElement}
              </div>
            );
          }
          return noDataElement;

        case 'Dynamic Segments':
          if (listThreadFiltersResponse?.data?.dynamicSegment) {
            let searchFilterSegment: GroupData =
              listThreadFiltersResponse?.data?.dynamicSegment;

            console.log('dynamicFilterSegement : ', searchFilterSegment);
            if (localSearchKey) {
              searchFilterSegment = filterRoutesByName(
                listThreadFiltersResponse?.data?.dynamicSegment,
                localSearchKey
              );
            }

            return (
              <div className="thread-segment-route-filter">
                <ZoInputText
                  name={'dynamicSegment'}
                  value={localSearchKey}
                  inputFieldProps={{
                    onChange: (e) => {
                      setLocalSearchkey(e?.target.value);
                    },
                    style: {
                      height: 14,
                    },
                  }}
                  startAdornment={<img src={SHARED_SVGS?.searchIcon} />}
                  onBlur={() => {}}
                  placeholder="Search Channel or Folder"
                />
                <Divider
                  style={{
                    width: '100%',
                    backgroundColor: '#d9d9d9',
                    margin: 'auto',
                    marginTop: 8,
                  }}
                />
                {searchFilterSegment
                  ? Object.entries(searchFilterSegment)?.map(([key, val]) => (
                      <ThreadSegmentRouteFilter
                        node={val}
                        nodeName={key}
                        selectedChannelIds={
                          localAppliedFilters?.dynamicSegment || []
                        }
                        toggleChecked={(id, checked) =>
                          handleToggleChecked('Dynamic Segments', id, checked)
                        }
                      />
                    ))
                  : noDataElement}
              </div>
            );
          }
          return noDataElement;

        case 'Customer Life Cycle':
          if (listThreadFiltersResponse?.data?.customerLifeCycle) {
            let searchFilterSegment: GroupData =
              listThreadFiltersResponse?.data?.customerLifeCycle;

            console.log('customerLifeCycleFilter : ', searchFilterSegment);
            if (localSearchKey) {
              searchFilterSegment = filterRoutesByName(
                listThreadFiltersResponse?.data?.customerLifeCycle,
                localSearchKey
              );
            }

            return (
              <div className="thread-segment-route-filter">
                <ZoInputText
                  name={'customerLifeCycle'}
                  value={localSearchKey}
                  inputFieldProps={{
                    onChange: (e) => {
                      setLocalSearchkey(e?.target.value);
                    },
                    style: {
                      height: 14,
                    },
                  }}
                  startAdornment={<img src={SHARED_SVGS?.searchIcon} />}
                  onBlur={() => {}}
                  placeholder="Search Channel or Folder"
                />
                <Divider
                  style={{
                    width: '100%',
                    backgroundColor: '#d9d9d9',
                    margin: 'auto',
                    marginTop: 8,
                  }}
                />
                {searchFilterSegment
                  ? Object.entries(searchFilterSegment)?.map(([key, val]) => (
                      <ThreadSegmentRouteFilter
                        node={val}
                        nodeName={key}
                        selectedChannelIds={
                          localAppliedFilters?.customerLifeCycle || []
                        }
                        toggleChecked={(id, checked) =>
                          handleToggleChecked(
                            'Customer Life Cycle',
                            id,
                            checked
                          )
                        }
                      />
                    ))
                  : noDataElement}
              </div>
            );
          }
          return noDataElement;

        default:
          return noDataElement;
      }
    } else if (threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD) {
      switch (selectedFilterTab) {
        case '':
          if (
            listThreadFiltersResponse?.data?.transactionType &&
            isArray(listThreadFiltersResponse?.data?.transactionType)
          ) {
            return getTransactionTypeFilters;
          }
          return <></>;
        default:
          if (listThreadFiltersResponse?.data?.customers) {
            return getCustomersFilters;
          }
          return <></>;
      }
    }
    return noDataElement;
  };

  const onClearFilter = () => {
    setSelectedFilterTab('');
    setLocalAppliedFilters(threadsFiltersInitialState);
    dispatch(
      updateAppliedThreadsFitler({
        threadsFilters: threadsFiltersInitialState,
      })
    );
    dispatch(updateCurrentChannel(''));
    handleClose();
  };

  const onApplyFilter = () => {
    let channelType =
      threadTabNavigationValue === ChannelTypeEnum.CUSTOMERTHREAD
        ? localAppliedFilters?.channelType
          ? localAppliedFilters?.channelType
          : ['C']
        : threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD
          ? ['THT']
          : ['THG'];

    applyThreadFilter({
      workspaceId,
      body: {
        filter: {
          channelType,
          teamMemberIds: localAppliedFilters?.teamMember,
          divisionIds: localAppliedFilters?.divisionList,
          cfaIds: localAppliedFilters?.cfaList,
          dynamicSegment: localAppliedFilters?.dynamicSegment,
          customerLifeCycle: localAppliedFilters?.customerLifeCycle,
          status: {
            ...localAppliedFilters?.transactionStatus,
            transactionType: localAppliedFilters?.issueThreadTransaction,
          },

          routes: localAppliedFilters?.routes,
          customerSegment: localAppliedFilters?.customerSegment,
          customers: localAppliedFilters?.customer,
        },
      },
      sellerWorkspaceId: workspaceId,
    });

    dispatch(
      updateAppliedThreadsFitler({ threadsFilters: localAppliedFilters })
    );
  };

  useEffect(() => {
    if (open) {
      let channelType =
        threadTabNavigationValue === ChannelTypeEnum.CUSTOMERTHREAD
          ? ['C', 'WAHA', 'WAGR']
          : threadTabNavigationValue === ChannelTypeEnum.ISSUETHREAD
            ? ['THT']
            : ['THG'];
      listThreadFilters({
        workspaceId,
        body: {
          filter: {
            channelType,
            status: {
              ...localAppliedFilters?.transactionStatus,
              transactionType: localAppliedFilters?.issueThreadTransaction,
            },
          },
        },
        params: {
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }, [open, threadTabNavigationValue]);

  useEffect(() => {
    setSelectedFilterTab('');
    setLocalAppliedFilters(threadsFiltersInitialState);
    dispatch(
      updateAppliedThreadsFitler({
        threadsFilters: threadsFiltersInitialState,
      })
    );
  }, [threadTabNavigationValue]);

  useEffect(() => {
    if (applyThreadFilterResponse?.isSuccess) {
      handleClose();
      dispatch(updateCurrentChannel(''));
      if ((applyThreadFilterResponse?.data as any)?.error) {
        return;
      }
      if (applyThreadFilterResponse?.data) {
        dispatch(
          updateAppliedThreadsFitler({
            threadsFilters: {
              ...appliedFilters,
              filteredChannels:
                applyThreadFilterResponse?.data?.channels?.map((i) => i?.id) ||
                [],
            },
          })
        );
      }
    } else if (applyThreadFilterResponse?.isError) {
      handleClose();
    }
  }, [applyThreadFilterResponse]);

  useEffect(() => {
    setLocalAppliedFilters(appliedFilters);
  }, [appliedFilters]);

  return {
    id,
    open,
    anchorEl,
    handleClick,
    renderFilters,
    handleClose,
    tabs,
    selectedFilterTab,
    handleChange,
    onClearFilter,
    onApplyFilter,
    listThreadFiltersResponse,
    applyThreadFilterResponse,
  };
};
