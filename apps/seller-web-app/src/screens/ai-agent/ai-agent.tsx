import React, { useEffect, useState } from 'react';
import './ai-agent.scss';
import { ALL_ROUTES, NewSwitchTabs, SHARED_SVGS } from '@zonofi/shared';
import { useLocation, useNavigate } from 'react-router-dom';
import { Backdrop } from '@zonofi/zo-components/backdrop';
import { AgentIntents, MessageBots } from '@zonofi/seller-agent-stack';
import { AgentSettings } from '@zonofi/seller-agent-stack';
import { AgentTasks } from '@zonofi/seller-agent-stack';
import { Guidance } from '@zonofi/seller-agent-stack';
import { Audience } from '@zonofi/seller-agent-stack';
import { Knowledge } from '@zonofi/seller-agent-stack';
import { Button } from '@mui/material';
import { Tab } from 'react-bootstrap';

const Tabs = (
  isOpenDrawer?: boolean,
  setIsOpenDrawer?: (val: boolean) => void
) => [
  {
    tabName: 'Workflows',
    Component: <MessageBots />,
    route: ALL_ROUTES.AI_AGENT_WORKFLOWS.path,
  },
  {
    tabName: 'Intents',
    Component: <AgentIntents />,
    route: ALL_ROUTES.AI_AGENT_INTENTS.path,
  },
  {
    tabName: 'Tasks',
    Component: <AgentTasks />,
    route: ALL_ROUTES.AI_AGENT_TASKS.path,
  },
  {
    tabName: 'Knowledge',
    Component: (
      <Knowledge
        isOpenDrawer={isOpenDrawer}
        setIsOpenDrawer={setIsOpenDrawer}
      />
    ),
    route: ALL_ROUTES.AI_AGENT_KNOWLEDGE.path,
  },
  {
    tabName: 'Guidance',
    Component: <Guidance />,
    route: ALL_ROUTES.AI_AGENT_GUIDANCE.path,
  },
  {
    tabName: 'Audience',
    Component: <Audience />,
    route: ALL_ROUTES.AI_AGENT_AUDIENCE.path,
  },
  {
    tabName: 'Settings',
    Component: <AgentSettings showEnableDescription={true} />,
    route: ALL_ROUTES.AI_AGENT_SETTINGS.path,
  },
];

export const AiAgentScreen: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedTab, setSelectedTab] = useState(0);
  const [isOpenDrawer, setIsOpenDrawer] = useState<boolean>(false);

  useEffect(() => {
    const currentPath = location.pathname;
    const currentTab = Tabs?.(isOpenDrawer, setIsOpenDrawer).findIndex(
      ({ tabName }) => currentPath.includes(tabName.toLowerCase())
    );
    if (currentTab !== -1) {
      setSelectedTab(currentTab);
    } else onSelectTab(0);
  }, [location.pathname]);

  const onSelectTab = (index: number) => {
    setSelectedTab(index);
    navigate(Tabs?.(isOpenDrawer, setIsOpenDrawer)?.[index]?.route);
  };

  return (
    <Backdrop className="ai-agent">
      <div className="agent-tab-bar">
        <NewSwitchTabs
          tabs={Tabs?.(isOpenDrawer, setIsOpenDrawer)}
          selectedTab={selectedTab}
          setSelectedTab={onSelectTab}
        />
        {selectedTab === 2 && (
          <Button
            variant="outlined"
            size="small"
            startIcon={
              <SHARED_SVGS.AddCircleUnfilled
                color="#33a7e8"
                width={18}
                height={18}
              />
            }
            onClick={() => setIsOpenDrawer(true)}
            sx={{
              color: '#33A7E8',
              textTransform: 'none',
              backgroundColor: '#e8f4fb',
              borderColor: 'transparent',
              paddding: '6px 12px',
              alignSelf: 'center',
              '&:hover': {
                backgroundColor: '#e0f2fe',
                borderColor: '#33A7E8',
              },
              fontSize: {
                xs: 14, // Default for extra small screens
                sm: 14, // Small screens
                md: 14, // Medium screens
                lg: 14, // Large screens (up to 1440px)
                xl: 16, // Extra large screens (1441px and above)
              },
            }}
          >
            <span className="primary-font-semibold">Add New Content</span>
          </Button>
        )}
      </div>
      {Tabs?.(isOpenDrawer, setIsOpenDrawer)?.[selectedTab]?.Component}
    </Backdrop>
  );
};
