import React, { useContext, useState } from 'react';
import { DrawerWrapper } from '@zonofi/commerce-common';
import { SchedulerHeader } from '../scheduler-header/scheduler-header';
import {
  Avatar,
  ThemeContext,
  globalStyles,
  SHARED_SVGS,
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
  TeamMember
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
} from '@mui/material';
import _ from 'lodash';

interface SchedulerDrawerProps {
  setDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  drawerOpen: boolean;
  reportType: string;
}

export const SchedulerDrawer: React.FC<SchedulerDrawerProps> = ({
  setDrawerOpen,
  drawerOpen,
  reportType,
}) => {
  const { theme } = useContext(ThemeContext);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const workspaceId = useAppSelector(getWorkspaceId);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const getSelectedName = (key) => getSelectedFilterValues(appliedFilters, key);
  const [dropDownFocus, setDropDownFocus] = useState({
    id: '',
    focus: false,
  });
  const [fetchTeamMembers] = useLazyGetChannelMembersSentInviteQuery();
  const teamMembers = useAppSelector(getTeamMembers);

  const [filteredTeamMember, setFilteredTeamMembers] = useState<TeamMember[]>(
    []
  );
  const [frequency, setFrequency] = useState<FrequencyEnum>(
    FrequencyEnum.SELECT
  );

  const [searchInput, setSearchInput] = useState('');

  React.useEffect(() => {
    const filteredList = teamMembers?.filter(
      (x) =>
        x.name
          .toLowerCase()
          .includes(searchInput.toLowerCase().replace(' ', '')) ||
        x.mobile
          .toLowerCase()
          .includes(searchInput.toLowerCase().replace(' ', ''))
    );
    setFilteredTeamMembers(filteredList);
  }, [searchInput]);

  React.useEffect(() => {
    fetchTeamMembers({
      workspaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
    });
  }, []);

  const [day, setDay] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('00');
  const [meridiem, setMeridiem] = useState('AM');

  const dates = Array.from({ length: 30 }, (_, i) =>
    String(i + 1).padStart(2, '0')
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

  const cfaName = getSelectedName(ListInputItemOptions.cfaReports)?.[0];
  const isCreateEnable = true;
  const renderSchedulerView = () => (
    <main className="chat-drawer-main scheduler-container">
      <SchedulerHeader
        onClose={() => setDrawerOpen(false)}
        reportType={reportType}
      />
      <div className="scheduler-selection-container">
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
          If you’d like to change the applied filter, click on ‘Change Filter’
          to navigate to the report list. Adjust the filter there and create the
          schedule again.
        </div>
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
            {getSelectedIds(ListInputItemOptions.tags)[0] === '1' ? (
              getReportTag('12am to 1pm', theme)
            ) : getSelectedIds(ListInputItemOptions.tags)[0] === '2' ? (
              getReportTag('1pm to 12am', theme)
            ) : (
              <div
                style={{ ...theme.fontConfig.regular, ...globalStyles.font14 }}
              >{`<Not-Applied>`}</div>
            )}
          </div>
        </div>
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
          {cfaName ? (
            <div className="scheduler-filter-card">
              <Avatar size={24} cfa={true} title={cfaName} />
              <div
                style={{
                  ...theme.fontConfig.regular,
                  ...globalStyles.font14,
                  ...globalStyles.mL6,
                }}
              >
                {' '}
                {cfaName}
              </div>
            </div>
          ) : (
            <div
              style={{ ...theme.fontConfig.regular, ...globalStyles.font14 }}
            >{`<Not-Applied>`}</div>
          )}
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
                  //   marginBottom: 22,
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
                      e?.target?.value as any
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
            ...globalStyles.mT40,
            lineHeight: '21px',
          }}
        >
          Who would you like to send this report to?
        </div>
        <FormControl
          style={{
            minWidth: '100%',
            marginLeft: 5,
            marginRight: 5,
            marginBottom: 22,
            fontFamily: theme.fontConfig.regular.fontFamily,
            height: 'auto',
          }}
          required={false}
          error={false}
          sx={customTextFieldProps('teamMember')}
        >
          <InputLabel
            id="select-label"
            style={{
              fontSize: 13,
            }}
            shrink={false}
          >
            {''}
          </InputLabel>

          <div
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              position: 'absolute',
              top: 7,
              display: 'flex',
              left: 5,
              flexWrap: 'wrap',
              maxHeight: 50,
              zIndex: 99,
            }}
          >
            {filteredTeamMember?.map((x) => (
              <div className="scheduler-filter-card">
                <Avatar size={24} cfa={true} title={x?.firstName} />
                <div
                  style={{
                    ...theme.fontConfig.regular,
                    ...globalStyles.font14,
                    ...globalStyles.mL6,
                  }}
                >
                  {' '}
                  {x?.firstName}
                </div>
              </div>
            ))}
          </div>

          <Select
            labelId="select-label"
            name={''}
            id={'team-member'}
            key={'team-member'}
            required={false}
            value={''}
            onOpen={() => {}}
            onChange={(e) => {
            //   setSearchInput(e?.target?.value);
            }}
            input={
              <OutlinedInput
                label={''}
                sx={{ fontSize: 13 }}
                placeholder={'Search your team member'}
              />
            }
            MenuProps={{
              PaperProps: {
                style: {
                  minWidth: '100%',
                  maxWidth: '100%',
                  fontSize: 13,
                  height: 'auto',
                  minHeight: 'auto',
                  maxHeight: 378,
                  marginBottom: 20,
                },
              },
            }}
            style={{
              minWidth: '100%',
              maxWidth: '100%',
              borderRadius: '10px',
            }}
          >
            {filteredTeamMember?.map?.((option) => (
              <MenuItem key={option?.id} value={option?.firstName}>
                <ListItemText
                  disableTypography
                  primary={option?.id}
                  sx={{ fontSize: 13, margin: 0 }}
                />
              </MenuItem>
            ))}
          </Select>
        </FormControl>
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
          onClick={() => {}}
        >
          Create Schedule
        </div>
      </div>
    </main>
  );
  return (
    <DrawerWrapper open={drawerOpen} onClose={() => setDrawerOpen(false)}>
      {renderSchedulerView()}
    </DrawerWrapper>
  );
};
