// ThreadsTabNavigator.tsx
import Tabs from '@mui/material/Tabs';
import TabList from '@mui/lab/TabList';
import Tab from '@mui/material/Tab';
import React, { useContext } from 'react';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';

const ThreadsTabNavigator: React.FC = () => {
  const [tabValue, setTabValue] = React.useState(0);
  const { theme } = useContext(ThemeContext);

  const tabContent = [
    { label: 'Customers', iconSource: SHARED_SVGS.CustomersTabIcon },
    { label: 'Issues', iconSource: SHARED_SVGS.IssuesTabIcon },
    { label: 'Groups', iconSource: SHARED_SVGS.GroupsTabIcon },
  ];
  const renderTab = ({ label, iconSource }) => {
    return (
      <Tab
        style={{
          ...theme.fontConfig.semiBold,
          fontSize: 12,
          color: label !== 'Customers' ? '#808285' : '#285376',
          textTransform: 'none',
          width: 120,
        }}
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
      value={tabValue}
      onChange={(e, newVal) => {
        setTabValue(newVal);
      }}
      style={{ width: 360, minHeight: '62px' }}
    >
      {tabContent.map((item) => renderTab(item))}
    </Tabs>
  );
};

export default ThreadsTabNavigator;
