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
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';

const ThreadsTabNavigator: React.FC = () => {
  const [tabValue, setTabValue] = React.useState(0);
  const { theme } = useContext(ThemeContext);
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);
  const selectedTabValue = useAppSelector(getThreadTabNavigationValue);
  const loggedInUserType = useGetLoggedInUserType();

  const tabContent = [
    {
      label: loggedInUserType === 'distributor' ? 'Seller' : 'Customers',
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
          color:
            selectedTabValue === value ? theme.secondary : theme.text.tertiary,
          textTransform: 'none',
          flex: 1,
          borderBottomWidth: '1px',
          borderStyle: 'solid',
          borderColor: selectedTabValue === value ? 'transparent' : '#BFC0C2',
        }}
        className="comms-threads-list-tab"
        value={value}
        disabled={!value}
        label={
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <Icon
              color={
                selectedTabValue === value
                  ? theme.secondary
                  : theme.text.tertiary
              }
              className="comms-threads-list-tab-icon"
            />
            <span className="comms-font-size-small"> {label} </span>
          </div>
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
