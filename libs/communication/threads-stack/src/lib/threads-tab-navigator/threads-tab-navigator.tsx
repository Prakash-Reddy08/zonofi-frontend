// ThreadsTabNavigator.tsx
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import {
  closeChatActionDrawer,
  dispatch,
  getThreadTabNavigationValue,
  updateCurrentChannel,
  updateThreadTabNavigationValue,
  useAppSelector,
  useGetLoggedInUserType,
  ChannelTypeEnum,
  updateSelectedMessage,
} from '@zonofi/seller-rtk-store';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import './threads-tab-navigator.scss';

const ThreadsTabNavigator: React.FC = () => {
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
    {
      label: 'Groups',
      Icon: COMMS_SVGS.GroupsTabIcon,
      value: ChannelTypeEnum.GROUPTHREAD,
    },
  ];
  const renderTab = ({ label, Icon, value }, index) => {
    return (
      <Tab
        key={index}
        style={{
          ...theme.fontConfig.semiBold,
          color: selectedTabValue === value ? '#32A7E8' : theme.text.tertiary,
          textTransform: 'none',
          flex: 1,
          borderBottomWidth: '1px',
          borderStyle: 'solid',
          borderColor: selectedTabValue === value ? 'transparent' : '#bfc0c2',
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
                selectedTabValue === value ? '#32A7E8' : theme.text.tertiary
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
        dispatch(closeChatActionDrawer());
        dispatch(updateCurrentChannel(''));
        dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
      }}
      sx={{
        '& .MuiTabs-flexContainer': {
          justifyContent: 'space-between',
        },
      }}
      TabIndicatorProps={{
        sx: {
          backgroundColor: '#32A7E8',
          fontSize: 14,
        },
      }}
    >
      {tabContent.map((item, index) => renderTab(item, index))}
    </Tabs>
  );
};

export default ThreadsTabNavigator;
