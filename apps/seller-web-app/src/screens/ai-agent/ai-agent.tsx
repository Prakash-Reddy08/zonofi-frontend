import { NewSwitchTabs } from '@zonofi/shared';
import { Backdrop } from '@zonofi/zo-components/backdrop';
import React, { useState } from 'react';
import './ai-agent.scss';
import { MessageBots } from './message-bots/message-bots';
import { AgentSettings } from './agent-settings/agent-settings';
import { AgentTasks } from './agent-tasks/agent-tasks';
import { Guidance } from './guidance/guidance';
import { Audience } from './audience/audience';
import { Knowledge } from './knowledge/knowledge';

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

  return (
    <Backdrop className="ai-agent">
      <div className="agent-tab-bar">
        <NewSwitchTabs
          tabs={Tabs}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
      </div>
      {Tabs[selectedTab].Component}
    </Backdrop>
  );
};
