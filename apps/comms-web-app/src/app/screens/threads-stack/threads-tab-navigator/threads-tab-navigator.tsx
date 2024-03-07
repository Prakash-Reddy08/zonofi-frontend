// ThreadsTabNavigator.tsx
import Tabs from '@mui/material/Tabs';
import TabList from '@mui/lab/TabList';
import Tab from '@mui/material/Tab';
import React, { useContext } from 'react';
import { SHARED_SVGS, ThemeContext, ChannelTypeEnum } from '@zonofi/shared';
import {
  dispatch,
  getThreadTabNavigationValue,
  updateThreadTabNavigationValue,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-components';

const ThreadsTabNavigator: React.FC = () => {
  const [tabValue, setTabValue] = React.useState(0);
  const { theme } = useContext(ThemeContext);
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);
  const selectedTabValue = useAppSelector(getThreadTabNavigationValue);
  const tabContent = [
    {
      label: 'Customers',
      Icon: COMMS_SVGS.CustomersTabIcon,
      value: ChannelTypeEnum.CUSTOMERTHREAD,
    },
    {
      label: 'Issues',
      Icon: COMMS_SVGS.IssuesTabIcon,
      value: ChannelTypeEnum.ISSUETHREAD,
    },
    { label: 'Groups', Icon: COMMS_SVGS.GroupsTabIcon, value: null },
  ];
  const renderTab = ({ label, Icon, value }) => {
    console.log('selected tab value => ', selectedTabValue, value);
    return (
      <Tab
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: 14,
          color:
            selectedTabValue === value ? theme.secondary : theme.text.tertiary,
          textTransform: 'none',
          flex: 1,
          minWidth: 130,
          borderBottomWidth: '1px',
          borderStyle: 'solid',
          borderColor: selectedTabValue === value ? 'transparent' : '#BFC0C2',
        }}
        value={value}
        disabled={!value}
        label={
          <span
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Icon
              width={20}
              height={20}
              color={
                selectedTabValue === value
                  ? theme.secondary
                  : theme.text.tertiary
              }
              height={24}
              width={24}
            />
            <span style={{ fontSize: 14 }}> {label} </span>
          </span>
        }
      />
    );
  };
  return (
    <Tabs
      value={threadTabNavigationValue}
      onChange={(e, newVal: ChannelTypeEnum) => {
        dispatch(updateThreadTabNavigationValue(newVal));
        // setTabValue(newVal);
      }}
      sx={{
        '& .MuiTabs-flexContainer': {
          justifyContent: 'space-between',
        },
      }}
      TabIndicatorProps={{
        sx: {
          backgroundColor: theme.secondary,
          fontSize: 14,
        },
      }}
    >
      {tabContent.map((item) => renderTab(item))}
    </Tabs>
  );
};

export default ThreadsTabNavigator;
