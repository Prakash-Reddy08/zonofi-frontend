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

const ThreadsTabNavigator: React.FC = () => {
  const [tabValue, setTabValue] = React.useState(0);
  const { theme } = useContext(ThemeContext);
  const threadTabNavigationValue = useAppSelector(getThreadTabNavigationValue);

  const tabContent = [
    {
      label: 'Customers',
      iconSource: SHARED_SVGS.CustomersTabIcon,
      value: ChannelTypeEnum.CUSTOMERTHREAD,
    },
    {
      label: 'Issues',
      iconSource: SHARED_SVGS.IssuesTabIcon,
      value: ChannelTypeEnum.ISSUETHREAD,
    },
    { label: 'Groups', iconSource: SHARED_SVGS.GroupsTabIcon, value: null },
  ];
  const renderTab = ({ label, iconSource, value }) => {
    return (
      <Tab
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: 12,
          color: label !== 'Customers' ? '#808285' : '#285376',
          textTransform: 'none',
          width: 120,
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
            <span>
              <img src={iconSource} />
            </span>
            <span> {label} </span>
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
    >
      {tabContent.map((item) => renderTab(item))}
    </Tabs>
  );
};

export default ThreadsTabNavigator;
