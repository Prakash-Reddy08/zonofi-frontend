import React, { useContext } from 'react';
import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import TabList from '@mui/lab/TabList';
import { ThemeContext } from '@zonofi/shared';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import {
  ChannelTypeEnum,
  ThreadTypeEnum,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';

interface ThreadsTabBarProps {
  handleChange: (event: React.SyntheticEvent, newValue: ThreadTypeEnum) => void;
}

interface ThreadsTabBarDataProps {
  label: string;
  value: ChannelTypeEnum;
  icon: JSX.Element;
}

export const ThreadsTabBar: React.FC<ThreadsTabBarProps> = ({
  handleChange,
}) => {
  const { theme } = useContext(ThemeContext);
  const loggedInUserType = useGetLoggedInUserType();

  const ThreadsTabBarData: ThreadsTabBarDataProps[] = [
    {
      label: loggedInUserType === 'distributor' ? 'Seller' : 'Customers',
      icon: <COMMS_SVGS.CustomersTabIcon />,
      value: ChannelTypeEnum.CUSTOMERTHREAD,
    },
    {
      label: 'Issues',
      icon: <COMMS_SVGS.IssuesTabIcon />,
      value: ChannelTypeEnum.ISSUETHREAD,
    },
    {
      label: 'Groups',
      icon: <COMMS_SVGS.GroupsTabIcon />,
      value: ChannelTypeEnum.GROUPTHREAD,
    },
  ];

  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
      <TabList
        onChange={handleChange}
        sx={{
          '& .MuiTabs-indicator': { backgroundColor: '#32a7e8' },
        }}
      >
        {ThreadsTabBarData.map(({ label, value, icon }, index) => (
          <Tab
            key={index}
            label={label}
            value={value}
            icon={icon}
            style={{
              ...theme.fontConfig.semiBold,
              textTransform: 'none',
              flex: 1,
              minHeight: 48,
            }}
            className="comms-threads-list-tab comms-font-size-small"
            sx={{
              '&.Mui-selected': { color: '#32a7e8' },
              '.MuiTab-iconWrapper': { margin: 0 },
            }}
          />
        ))}
      </TabList>
    </Box>
  );
};
