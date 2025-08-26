import React, { useContext, useState } from 'react';
import { DrawerWrapper } from '@zonofi/commerce-common';
import { ToastType } from '@zonofi/commerce-design-system';
import { SchedulerHeader } from '../scheduler-header/scheduler-header';
import {
  Avatar,
  ThemeContext,
  globalStyles,
  SHARED_SVGS,
  colors,
} from '@zonofi/shared';
import {
  ListInputItemOptions,
  getAppliedFilters,
  getSelectedFilterIds,
  getSelectedFilterValues,
  useAppSelector,
  FrequencyEnum,
  Days,
  getWorkspaceId,
  useLazyGetChannelMembersSentInviteQuery,
  getTeamMembers,
  TeamMember,
  useCreateSchedulerMutation,
  getPrincipalWorkspaceDetails,
  Scheduler,
  clearAppliedFilter,
  dispatch,
  getUserInviteId,
  getUserData,
} from '@zonofi/seller-rtk-store';
import { getReportTag } from '../report-list/report-list';
import './styles.scss';
import {
  FormControl,
  InputLabel,
  ListItemText,
  MenuItem,
  OutlinedInput,
  Select,
  TextField,
} from '@mui/material';
import _ from 'lodash';
import { ReportType } from '../../model';

interface successModal {
  successMsg: string;
  heading: string;
  open: boolean;
}

export interface TostMsg {
  toast: boolean;
  toastType: ToastType;
  msg: string;
  title: string;
}

interface SchedulerDrawerProps {
  setDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setViewSchedulersDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  drawerOpen: boolean;
  reportType: ReportType;
  reportId: string;
  selectedSchedule: Scheduler;
  setSuccessModal?: React.Dispatch<successModal>;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  reportHeadingLabel: string;
}

export const SchedulerDrawer: React.FC<SchedulerDrawerProps> = ({
  setDrawerOpen,
  setViewSchedulersDrawerOpen,
  drawerOpen,
  reportType,
  reportId,
  selectedSchedule,
  setSuccessModal,
  setToastMsg,
  reportHeadingLabel,
}) => {
  const { theme } = useContext(ThemeContext);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const workspaceId = useAppSelector(getWorkspaceId);
  const getSelectedIds = (key: string) =>
    getSelectedFilterIds(appliedFilters, key);
  const getSelectedName = (key: string) =>
    getSelectedFilterValues(appliedFilters, key);
  const [isSendCopy, setIsSendCopy] = useState(false);
  const [fetchTeamMembers] = useLazyGetChannelMembersSentInviteQuery();
  const teamMembers = useAppSelector(getTeamMembers);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const userInviteId = useAppSelector(getUserInviteId);
  const userData = useAppSelector(getUserData);

  const [createScedulers, createScedulersResponse] =
    useCreateSchedulerMutation();

  const [filteredTeamMember, setFilteredTeamMembers] = useState<TeamMember[]>(
    [],
  );
  const [frequency, setFrequency] = useState<FrequencyEnum>(
    FrequencyEnum.SELECT,
  );

  const [selectedTeamMembers, setSelectedTeamMembers] = useState<TeamMember[]>(
    [],
  );

  const [searchInput, setSearchInput] = useState('');

  const [day, setDay] = useState(Days.MONDAY);
  const [date, setDate] = useState('01');
  const [time, setTime] = useState('00');
  const [meridiem, setMeridiem] = useState('AM');

  React.useEffect(() => {
    const filteredList = teamMembers?.filter(
      (x) =>
        x.name
          .toLowerCase()
          .includes(searchInput.toLowerCase().replace(' ', '')) ||
        x.mobile
          .toLowerCase()
          .includes(searchInput.toLowerCase().replace(' ', '')),
    );
    if (_.isEmpty(searchInput)) {
      setFilteredTeamMembers([]);
    } else {
      setFilteredTeamMembers(filteredList);
    }
  }, [searchInput]);

  React.useEffect(() => {
    fetchTeamMembers({
      workspaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
    });
  }, []);

  React.useEffect(() => {
    if (selectedSchedule) {
      const scheduleTimings = selectedSchedule?.scheduleTimings;
      setDay((scheduleTimings?.weeklyDay as Days) ?? Days.MONDAY);
      setDate(scheduleTimings?.monthlyDate ?? '01');
      const timeIn24 = Number(scheduleTimings?.time?.slice(0, -3));
      const hours = timeIn24 % 12 || 12;
      const period = timeIn24 >= 12 ? 'PM' : 'AM';
      setTime(hours >= 10 ? `${hours}` : `0${hours}`);
      setMeridiem(period);
      setFrequency(selectedSchedule?.frequency ?? FrequencyEnum.SELECT);
      const teamMemberIds = selectedSchedule?.recepientIds?.map((x) => x?.id);
      const selectedTeamMembers = teamMembers?.filter((x) =>
        teamMemberIds?.includes(x?.id),
      );
      setSelectedTeamMembers(selectedTeamMembers ?? []);
    } else {
      setSelectedTeamMembers([]);
    }
  }, [selectedSchedule, drawerOpen]);

  const resetFilters = () => {
    setDate('01');
    setDay(Days.MONDAY);
    setMeridiem('AM');
    setTime('00');
    setFrequency(FrequencyEnum.SELECT);
    setSelectedTeamMembers([]);
    dispatch(clearAppliedFilter());
  };

  const dates = Array.from({ length: 30 }, (_, i) =>
    String(i + 1).padStart(2, '0'),
  );
  const times = [
    '00',
    ...Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0')),
  ];
  const frequencies = [
    FrequencyEnum?.SELECT,
    FrequencyEnum?.DAILY,
    FrequencyEnum?.WEEKLY,
    FrequencyEnum?.MONTHLY,
  ];
  const days = [
    Days.MONDAY,
    Days.TUSEDAY,
    Days.WEDNESDAY,
    Days.THURSDAY,
    Days.FRIDAY,
    Days.SATURDAY,
    Days.SUNDAY,
  ];
  const dropDownListItems = [
    {
      label: 'Frequency',
      id: 'frequency',
      size: 1,
    },
    ...(frequency === FrequencyEnum?.WEEKLY
      ? [
          {
            label: 'Day',
            id: 'day',
            size: 1,
          },
        ]
      : []),
    ...(frequency === FrequencyEnum?.MONTHLY
      ? [
          {
            label: 'Date',
            id: 'date',
            size: 1,
          },
        ]
      : []),
    {
      label: 'Time',
      id: 'time',
      size: 0.5,
    },
    {
      label: '',
      size: 0.5,
      id: 'meridiem',
    },
  ];

  const renderScheduledString = (frequency: FrequencyEnum) => {
    switch (frequency) {
      case FrequencyEnum.DAILY:
        return (
          <>
            <span style={{ ...theme.fontConfig.regular }}>
              You will receive report of{' '}
            </span>
            <span
              style={{ ...theme.fontConfig.semiBold }}
            >{` last 24 Hours daily at ${time} ${meridiem}`}</span>
          </>
        );
      case FrequencyEnum.MONTHLY:
        return (
          <>
            <span style={{ ...theme.fontConfig.regular }}>
              You will receive report of the
            </span>
            <span
              style={{ ...theme.fontConfig.semiBold }}
            >{` last month on the ${date} of each month at ${time} ${meridiem}`}</span>
          </>
        );
      case FrequencyEnum.WEEKLY:
        return (
          <>
            <span style={{ ...theme.fontConfig.regular }}>
              You will receive report of the
            </span>
            <span
              style={{ ...theme.fontConfig.semiBold }}
            >{` last 7 days every ${day} at ${time} ${meridiem}`}</span>
          </>
        );
      default:
        return '';
    }
  };

  const renderScheduledString_ = (frequency: FrequencyEnum) => {
    switch (frequency) {
      case FrequencyEnum.DAILY:
        return `You will receive report of last 24 Hours daily at ${time} ${meridiem}`;

      case FrequencyEnum.MONTHLY:
        return `You will receive report of the last month on the ${date} of each month at ${time} ${meridiem}`;
      case FrequencyEnum.WEEKLY:
        return `You will receive report of the last 7 days every ${day} at ${time} ${meridiem}`;
      default:
        return '';
    }
  };

  const inputOptions = {
    frequency: frequencies?.map((x) => ({
      id: x,
      value: x,
    })),
    day: days?.map((x) => ({
      id: x,
      value: x,
    })),
    date: dates?.map((x) => ({
      id: x,
      value: x,
    })),
    time: times?.map((x) => ({
      id: x,
      value: x,
    })),
    meridiem: [
      {
        id: 'AM',
        value: 'AM',
      },
      {
        id: 'PM',
        value: 'PM',
      },
    ],
  };

  const inputItem = {
    frequency,
    day,
    date,
    time,
    meridiem,
  };

  const setInputItem = {
    frequency: setFrequency,
    day: setDay,
    date: setDate,
    time: setTime,
    meridiem: setMeridiem,
  };

  type Frequencykeys = 'frequency' | 'day' | 'date' | 'time' | 'meridiem';

  const customTextFieldProps = (id: string) => {
    return {
      '& .MuiOutlinedInput-root': {
        '& fieldset': {
          borderColor: '#29346280',
          ...(id === 'time'
            ? { borderRightWidth: 0 }
            : { borderRightWidth: 1 }),
        },
        '&:hover fieldset': {
          borderColor: '#29346280',
          ...(id === 'time'
            ? { borderRightWidth: 0 }
            : { borderRightWidth: 1 }),
        },
        '&.Mui-focused fieldset': {
          borderColor: '#29346280',
          ...(id === 'time'
            ? { borderRightWidth: 0 }
            : { borderRightWidth: 1 }),
        },
      },
      '& .MuiInputLabel-root': {
        color: '#1D1D22',
        fontSize: 14,
        fontFamily: theme.fontConfig.regular.fontFamily,
        transform: 'translate(14px, 12px) scale(1)',
        '&.Mui-focused': {
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          color: '#1D1D22',
          fontSize: 12,
          transform: 'translate(14px, -6px) scale(0.75)',
        },
        '&.MuiInputLabel-shrink': {
          transform: 'translate(14px, -6px) scale(0.75)',
        },
      },
    };
  };

  const startAdornment = (
    <div
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        display: 'flex',
        maxHeight: 50,
        zIndex: 99,
        maxWidth: '60%',
        // flexWrap: 'wrap',
        // overflowY: 'scroll',
        ...(!_.isEmpty(selectedTeamMembers) ? globalStyles.mR10 : {}),
      }}
    >
      {selectedTeamMembers?.slice(0, 3)?.map((x) => (
        <div className="scheduler-filter-card" style={{ ...globalStyles.mR4 }}>
          <Avatar size={24} cfa={true} title={x?.name} />
          <div
            style={{
              ...theme.fontConfig.regular,
              ...globalStyles.font14,
              ...globalStyles.mL6,
              width: 'max-content',
            }}
          >
            {' '}
            {x?.name}
          </div>
          <img
            src={SHARED_SVGS.CrossIcon}
            alt=""
            style={{
              height: 15,
              width: 15,
              cursor: 'pointer',
              ...globalStyles.mL4,
            }}
            onClick={() => {
              setSelectedTeamMembers(
                selectedTeamMembers?.filter((y) => y.id !== x?.id),
              );
            }}
          />
        </div>
      ))}
      {selectedTeamMembers?.length > 3 && (
        <div
          style={{
            borderColor: 'transparent',
            borderStyle: 'solid',
            borderWidth: 1,
            borderRadius: 4,
            backgroundColor: '#4481B41A',
          }}
        >
          <div
            style={{
              padding: 3,
              color: colors.vividSkyBlue.color,
              width: 'max-content',
            }}
          >
            {`+ ${selectedTeamMembers?.length - 3}`}
          </div>
        </div>
      )}
    </div>
  );

  const cfaNames = getSelectedName(ListInputItemOptions.cfaReports);
  const customerNames = getSelectedName(ListInputItemOptions.cfaCustomers);
  const isCreateEnable =
    frequency !== FrequencyEnum.SELECT && !_.isEmpty(selectedTeamMembers);

  const selectedTeamMemberObj = selectedTeamMembers?.map((x) => ({
    id: x?.id,
    name: x?.name,
  }));
  const formattedTime = meridiem === 'PM' ? `${12 + Number(time)}` : time;
  const scheduleTiming = {
    Daily: {
      time: `${formattedTime}:00`,
    },
    Weekly: {
      weeklyDay: day,
      time: `${formattedTime}:00`,
    },
    Monthly: {
      monthlyDate: date,
      time: `${formattedTime}:00`,
    },
    Select: {
      time: `${formattedTime}:00`,
    },
  };

  const createSchedulers = () => {
    const payload = {
      workspaceId,
      reportId: reportId,
      frequency,
      scheduleTimings: scheduleTiming[frequency],
      sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
      ...(selectedSchedule ? { schedulerId: selectedSchedule.id } : {}),
      filters: [
        ...(!_.isEmpty(getSelectedIds(ListInputItemOptions.cfaReports))
          ? [
              {
                filter: 'cfaIds',
                type: 'Include',
                value: getSelectedIds(ListInputItemOptions.cfaReports),
                name: getSelectedName(ListInputItemOptions.cfaReports),
              },
            ]
          : []),
        ...(!_.isEmpty(getSelectedIds(ListInputItemOptions.tags))
          ? [
              {
                filter: 'slot',
                type: 'Include',
                value: getSelectedIds(ListInputItemOptions.tags)
                  ? getSelectedIds(ListInputItemOptions.tags)[0] === '1'
                    ? '12am to 1pm'
                    : '1pm to 12am'
                  : [],
                name: getSelectedName(ListInputItemOptions.tags),
              },
            ]
          : []),

        ...(!_.isEmpty(getSelectedIds(ListInputItemOptions.cfaCustomers))
          ? [
              {
                filter: 'customer',
                type: 'Include',
                value: getSelectedIds(ListInputItemOptions.cfaCustomers),
                name: getSelectedName(ListInputItemOptions.cfaCustomers),
              },
            ]
          : []),

        {
          filter: 'isSeller',
          type: 'Include',
          value: reportType === ReportType.CFA_ORDER_REPORT ? true : false,
          name: [],
        },
        {
          type: 'Include',
          value: selectedPrincipal?.sellerId || workspaceId,
          filter: 'sellerWorkspaceId',
          name: [],
        },
      ],
      recepientIds: isSendCopy
        ? [
            ...selectedTeamMemberObj,
            { id: userInviteId, name: userData?.firstName ?? '' },
          ]
        : (selectedTeamMemberObj ?? []),
      isArchived: false,
    };

    createScedulers(payload);
  };

  React.useEffect(() => {
    if (createScedulersResponse?.data && createScedulersResponse?.isSuccess) {
      resetFilters();
      setDrawerOpen(false);
      setViewSchedulersDrawerOpen(true);
      if (!_.isUndefined(createScedulersResponse?.data?.msg)) {
        setToastMsg({
          toast: true,
          toastType: ToastType.ERROR,
          msg: createScedulersResponse?.data?.msg ?? '',
          title: ToastType.ERROR,
        });
      } else {
        setSuccessModal &&
          setSuccessModal({
            open: true,
            heading: _.isUndefined(selectedSchedule?.id)
              ? 'Report Scheduled Successfully!'
              : 'Report Schedule Updated Successfully!',
            successMsg: `The ${reportType} Order Report has been successfully scheduled, and ${renderScheduledString_(
              frequency,
            )}`,
          });
      }
    }
  }, [createScedulersResponse]);

  const selectedCfa = selectedSchedule?.filters?.find(
    (x) => x?.filter === 'cfaIds',
  );
  const selectedTag = selectedSchedule?.filters?.find(
    (x) => x?.filter === 'slot',
  );

  const selectedCustomer = selectedSchedule?.filters?.find(
    (x) => x?.filter === 'customer',
  );

  const renderSchedulerView = () => (
    <main className="chat-drawer-main scheduler-container">
      <SchedulerHeader
        onClose={() => {
          resetFilters();
          setDrawerOpen(false);
        }}
        resetFilters={resetFilters}
        reportType={reportType}
        reportHeadingLabel={reportHeadingLabel}
        setViewSchedulersDrawerOpen={setViewSchedulersDrawerOpen}
      />
      <div className="scheduler-selection-container">
        {getSelectedIds(ListInputItemOptions.tags)[0] ||
        !_.isEmpty(cfaNames) ||
        !_.isEmpty(customerNames) ||
        selectedSchedule?.filters?.length > 2 ? (
          <>
            <div
              style={{
                ...theme.fontConfig.semiBold,
                ...globalStyles.font16,
                ...globalStyles.mB8,
                lineHeight: '21px',
              }}
            >
              Filters Applied
            </div>
            <div
              style={{
                ...theme.fontConfig.regular,
                ...globalStyles.font14,
                color: '#676769',
              }}
            >
              If you’d like to change the applied filter, click on ‘Change
              Filter’ to navigate to the report list. Adjust the filter there
              and create the schedule again.
            </div>
          </>
        ) : null}

        {getSelectedIds(ListInputItemOptions.tags)[0] || selectedTag ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.mT16,
              ...globalStyles.mB16,
            }}
          >
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <div
                style={{
                  ...theme.fontConfig.regular,
                  ...globalStyles.font12,
                  color: '#626F86',
                  ...globalStyles.mR16,
                }}
              >
                Tags:
              </div>
              {selectedTag?.value ? (
                //@ts-ignore
                getReportTag(selectedTag?.value, theme)
              ) : getSelectedIds(ListInputItemOptions.tags)[0] === '1' ? (
                getReportTag('12am to 1pm', theme)
              ) : getSelectedIds(ListInputItemOptions.tags)[0] === '2' ? (
                getReportTag('1pm to 12am', theme)
              ) : (
                <div
                  style={{
                    ...theme.fontConfig.regular,
                    ...globalStyles.font14,
                  }}
                >{`<Not-Applied>`}</div>
              )}
            </div>
          </div>
        ) : null}

        {(!_.isEmpty(cfaNames) && reportType === ReportType.CFA_ORDER_REPORT) ||
        selectedCfa ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              ...globalStyles.mT16,
              ...globalStyles.mB16,
            }}
          >
            <div
              style={{
                ...theme.fontConfig.regular,
                ...globalStyles.font12,
                color: '#626F86',
                ...globalStyles.mR16,
              }}
            >
              CFAs:
            </div>
            {!_.isEmpty(cfaNames) || selectedCfa?.name ? (
              <div
                style={{
                  ...globalStyles.displayFlex,
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                {selectedCfa?.name
                  ? selectedCfa?.name?.map((cfa) => (
                      <div
                        className="scheduler-filter-card"
                        style={{ ...globalStyles.mR8 }}
                      >
                        <Avatar size={24} cfa={true} title={cfa} />
                        <div
                          style={{
                            ...theme.fontConfig.regular,
                            ...globalStyles.font14,
                            ...globalStyles.mL6,
                          }}
                        >
                          {' '}
                          {cfa}
                        </div>
                      </div>
                    ))
                  : cfaNames?.map((cfa) => (
                      <div
                        className="scheduler-filter-card"
                        style={{ ...globalStyles.mR8 }}
                      >
                        <Avatar size={24} cfa={true} title={cfa} />
                        <div
                          style={{
                            ...theme.fontConfig.regular,
                            ...globalStyles.font14,
                            ...globalStyles.mL6,
                          }}
                        >
                          {' '}
                          {cfa}
                        </div>
                      </div>
                    ))}
              </div>
            ) : (
              <div
                style={{ ...theme.fontConfig.regular, ...globalStyles.font14 }}
              >{`<Not-Applied>`}</div>
            )}
          </div>
        ) : null}

        {(!_.isEmpty(customerNames) &&
          reportType === ReportType.ORDER_LINE_REPORT) ||
        selectedCustomer ? (
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
              ...globalStyles.mT16,
              ...globalStyles.mB16,
            }}
          >
            <div
              style={{
                ...theme.fontConfig.regular,
                ...globalStyles.font12,
                color: '#626F86',
                ...globalStyles.mR16,
              }}
            >
              Customers:
            </div>
            {!_.isEmpty(customerNames) || selectedCustomer ? (
              <div
                style={{
                  ...globalStyles.displayFlex,
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                {selectedCustomer?.name
                  ? selectedCustomer?.name?.map((customer) => (
                      <div
                        className="scheduler-filter-card"
                        style={{ ...globalStyles.mR8 }}
                      >
                        <Avatar size={24} cfa={true} title={customer} />
                        <div
                          style={{
                            ...theme.fontConfig.regular,
                            ...globalStyles.font14,
                            ...globalStyles.mL6,
                          }}
                        >
                          {' '}
                          {customer}
                        </div>
                      </div>
                    ))
                  : customerNames?.map((customer) => (
                      <div
                        className="scheduler-filter-card"
                        style={{ ...globalStyles.mR8 }}
                      >
                        <Avatar size={24} cfa={true} title={customer} />
                        <div
                          style={{
                            ...theme.fontConfig.regular,
                            ...globalStyles.font14,
                            ...globalStyles.mL6,
                          }}
                        >
                          {' '}
                          {customer}
                        </div>
                      </div>
                    ))}
              </div>
            ) : (
              <div
                style={{ ...theme.fontConfig.regular, ...globalStyles.font14 }}
              >{`<Not-Applied>`}</div>
            )}
          </div>
        ) : null}

        {getSelectedIds(ListInputItemOptions.tags)[0] ||
        !_.isEmpty(cfaNames) ||
        !_.isEmpty(customerNames) ||
        selectedSchedule?.filters?.length > 2 ? (
          <div
            style={{
              color: '#33A7E8',
              ...theme.fontConfig.semiBold,
              ...globalStyles.font14,
              textDecoration: 'underline',
              cursor: 'pointer',
              ...globalStyles.mT12,
            }}
            onClick={() => {
              setDrawerOpen(false);
            }}
          >
            Change Filter
          </div>
        ) : null}

        {_.isEmpty(getSelectedIds(ListInputItemOptions.tags)) &&
          _.isEmpty(cfaNames) &&
          _.isEmpty(customerNames) &&
          !(selectedSchedule?.filters?.length > 2) && (
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexColumn,
              }}
            >
              <div
                style={{ ...theme.fontConfig.regular, ...globalStyles.font14 }}
              >
                No filters Applied
              </div>
              <div
                style={{
                  color: '#33A7E8',
                  ...theme.fontConfig.semiBold,
                  ...globalStyles.font14,
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  ...globalStyles.mT12,
                }}
                onClick={() => {
                  setDrawerOpen(false);
                }}
              >
                Change Filter
              </div>
            </div>
          )}

        <div
          style={{
            ...theme.fontConfig.semiBold,
            ...globalStyles.font16,
            ...globalStyles.mB12,
            ...globalStyles.mT40,
            lineHeight: '21px',
          }}
        >
          Frequency
        </div>

        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          {dropDownListItems?.map((item) => {
            return (
              <FormControl
                sx={customTextFieldProps(item?.id)}
                style={{
                  minWidth: item?.size === 0.5 ? 96 : 192,
                  marginLeft:
                    item?.id === 'meridiem' || item?.id === 'frequency' ? 0 : 5,
                  marginRight: item?.size === 0.5 ? 0 : 5,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                  height: 72,
                }}
                required={false}
                error={false}
              >
                <InputLabel
                  id="select-label"
                  style={{
                    fontSize: 13,
                  }}
                >
                  {item.label}
                </InputLabel>
                <Select
                  labelId="select-label"
                  name={item?.label}
                  id={item?.id}
                  key={item?.id}
                  required={true}
                  value={inputItem[item.id as Frequencykeys]}
                  onOpen={() => {}}
                  onChange={(e) => {
                    setInputItem[item.id as Frequencykeys](
                      e?.target?.value as any,
                    );
                  }}
                  input={
                    <OutlinedInput
                      label={item?.label}
                      sx={{ fontSize: 13 }}
                      placeholder={''}
                    />
                  }
                  MenuProps={{
                    PaperProps: {
                      style: {
                        minWidth: item?.size === 0.5 ? 96 : 192,
                        maxWidth: item?.size === 0.5 ? 96 : 192,
                        fontSize: 13,
                        height: 'auto',
                        minHeight: 'auto',
                        maxHeight: 378,
                        marginBottom: 20,
                      },
                    },
                  }}
                  sx={{
                    height: 44,
                    borderRadius: '6px',
                    ...theme.fontConfig.regular,
                    '& .MuiSelect-select': {
                      height: '44px',
                      display: 'flex',
                      alignItems: 'center',
                    },
                  }}
                  style={{
                    minWidth: item?.size === 0.5 ? 96 : 192,
                    maxWidth: item?.size === 0.5 ? 96 : 192,
                    borderRadius:
                      item?.id === 'time'
                        ? '6px 0px 0px 6px'
                        : item?.id === 'meridiem'
                          ? '0px 6px 6px 0px'
                          : '6px ',
                  }}
                >
                  {inputOptions[item?.id as Frequencykeys]?.map((option) => (
                    <MenuItem key={option?.id} value={option?.value}>
                      <ListItemText
                        disableTypography
                        primary={option?.value}
                        sx={{ fontSize: 13, margin: 0 }}
                      />
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            );
          })}
        </div>
        {!_.isEmpty(renderScheduledString(frequency)) && (
          <div className="scheduler-string-container">
            <img src={SHARED_SVGS.iconInfo} alt="" />
            <div
              style={{
                ...globalStyles.font14,
                ...globalStyles.mL8,
                color: '#0048B3',
              }}
            >
              {renderScheduledString(frequency)}
            </div>
          </div>
        )}

        <div
          style={{
            ...theme.fontConfig.semiBold,
            ...globalStyles.font16,
            ...globalStyles.mB12,
            ...globalStyles.mT25,
            lineHeight: '21px',
          }}
        >
          Who would you like to send this report to?
        </div>
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          <TextField
            variant="outlined"
            inputProps={{
              style: { fontSize: 14 },
              maxLength: 100,
              autoComplete: 'off',
            }}
            InputLabelProps={{
              style: { fontSize: 14, lineHeight: '17px' },
            }}
            label={''}
            name={''}
            id={'teamMember'}
            key={'teamMember'}
            placeholder={'Search your team member'}
            required={true}
            onChange={(e) => setSearchInput(e?.target?.value)}
            value={searchInput}
            disabled={false}
            sx={{
              width: '100%',
              ...customTextFieldProps('teamMember'),
            }}
            onClick={() => {
              setFilteredTeamMembers(teamMembers);
            }}
            onBlur={(e) => {
              const relatedTarget = e.relatedTarget || document.activeElement;
              if (
                relatedTarget &&
                relatedTarget.closest('.scheduler-members-drop-down-container')
              ) {
                e.preventDefault();
              } else {
                setFilteredTeamMembers([]);
              }
            }}
            className="text-input"
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              height: 'auto',
              minHeight: 'auto',
            }}
            InputProps={{
              sx: {
                borderRadius: '6px',
                height: '42px',
                borderColor: '#29346280',
                ...theme.fontConfig.regular,
                fontSize: 14,
                width: '100%',
              },
              className: 'comms-font-size-regular',
              startAdornment: startAdornment,
              endAdornment: null,
            }}
            error={false}
            helperText={null}
          />
        </div>
        {filteredTeamMember?.length > 0 && (
          <div
            className="scheduler-members-drop-down-container"
            style={{
              borderColor: colors.chineseWhite.primary,
              backgroundColor: theme.dropDown.background,
              borderRadius: '4px',
              borderStyle: 'solid',
              borderWidth: '1px',
              boxShadow: '0px 0px 1px rgba(0, 0, 0, 0.6)',
              padding: 8,
              height: 'auto',
              zIndex: 420000,
            }}
            onMouseDown={(e) => {
              e.preventDefault();
            }}
          >
            <div
              style={{
                height: 'auto',
                width: '100%',
                overflowY: 'scroll',
                display: 'flex',
                maxHeight: 150,
                flexDirection: 'row',
                flexWrap: 'wrap',
              }}
            >
              {filteredTeamMember?.map((x) => (
                <div
                  className="scheduler-filter-card"
                  style={{
                    ...globalStyles.mR10,
                    ...globalStyles.mB8,
                    cursor: 'pointer',
                    backgroundColor: selectedTeamMembers?.some(
                      (y) => y?.id === x?.id,
                    )
                      ? '#e8f4fb'
                      : 'transparent',
                  }}
                  onClick={() => {
                    if (selectedTeamMembers?.some((y) => y?.id === x?.id)) {
                      setSelectedTeamMembers(
                        selectedTeamMembers?.filter((z) => z?.id !== x?.id),
                      );
                      setSearchInput('');
                    } else {
                      setSelectedTeamMembers([...selectedTeamMembers, x]);
                      setSearchInput('');
                    }
                  }}
                >
                  <Avatar size={24} cfa={true} title={x?.name} />
                  <div
                    style={{
                      ...theme.fontConfig.regular,
                      ...globalStyles.font14,
                      ...globalStyles.mL6,
                      color: selectedTeamMembers?.some((y) => y?.id === x?.id)
                        ? '#32a7e8'
                        : theme.text.primary,
                    }}
                  >
                    {' '}
                    {x?.name}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
            ...globalStyles.mT14,
          }}
        >
          <img
            src={
              isSendCopy
                ? SHARED_SVGS.CheckBoxBlueSVG
                : SHARED_SVGS.CheckBoxDefault
            }
            onClick={() => {
              setIsSendCopy(!isSendCopy);
            }}
            style={{
              height: 15,
              width: 15,
              ...globalStyles.mR8,
              cursor: 'pointer',
            }}
            alt=""
          />
          <div style={{ ...theme.fontConfig.regular, ...globalStyles.font14 }}>
            Send a copy to myself
          </div>
        </div>
      </div>

      <div
        className="footer-container"
        style={{
          justifyContent: 'flex-end',
        }}
      >
        <div
          className="create-schedule-button"
          style={{
            ...theme.fontConfig.semiBold,
            backgroundColor: isCreateEnable ? '#32A7E8' : '#999',
            cursor: isCreateEnable ? 'pointer' : 'default',
          }}
          onClick={() => {
            createSchedulers();
          }}
        >
          {selectedSchedule ? 'Save Schedule' : 'Create Schedule'}
        </div>
      </div>
    </main>
  );
  return (
    <DrawerWrapper
      open={drawerOpen}
      onClose={() => {
        resetFilters();
        setDrawerOpen(false);
      }}
    >
      {renderSchedulerView()}
    </DrawerWrapper>
  );
};
