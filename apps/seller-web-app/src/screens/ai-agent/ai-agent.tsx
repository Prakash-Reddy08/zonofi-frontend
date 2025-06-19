import { NewSwitchTabs, SHARED_SVGS } from '@zonofi/shared';
import { Backdrop } from '@zonofi/zo-components/backdrop';
import React, { useState } from 'react';
import './ai-agent.scss';
import { MessageBots } from './message-bots/message-bots';
import { AgentSettings } from './agent-settings/agent-settings';
import { AgentTasks } from './agent-tasks/agent-tasks';
import { Guidance } from './guidance/guidance';
import { Audience } from './audience/audience';
import { Knowledge } from './knowledge/knowledge';
import { Button } from '@mui/material';
import { AddContentDrawer } from './add-content-drawer';

const Tabs = [
  { tabName: 'Workflows', Component: <MessageBots /> },
  { tabName: 'Tasks', Component: <AgentTasks /> },
  { tabName: 'Knowledge', Component: <Knowledge /> },
  { tabName: 'Guidance', Component: <Guidance /> },
  { tabName: 'Audience', Component: <Audience /> },
  { tabName: 'Settings', Component: <AgentSettings /> },
];

export const AiAgentScreen: React.FC = () => {
  const [selectedTab, setSelectedTab] = useState(0);

  const [isOpenDrawer, setIsOpenDrawer] = useState<boolean>(false);
  const [showSuccessTooltip, setShowSuccessTooltip] = useState<boolean>(false);

  const onCloseDrawer = () => {
    setIsOpenDrawer(false);
  };

  return (
    <Backdrop className="ai-agent">
      <div className="agent-tab-bar">
        <NewSwitchTabs
          tabs={Tabs}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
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
      {Tabs[selectedTab].Component}
      <AddContentDrawer
        isOpenDrawer={isOpenDrawer}
        onCloseDrawer={onCloseDrawer}
        setShowSuccessTooltip={setShowSuccessTooltip}
      />
      {showSuccessTooltip && (
        <div className="ai-agent-tooltip">
          <img src={SHARED_SVGS.TickDoneCheckGreen} alt="" />
          <span className="primary-font-regular">
            Content Added Successfully
          </span>
        </div>
      )}
    </Backdrop>
  );
};
