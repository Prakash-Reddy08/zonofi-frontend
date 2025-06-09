import { ZoSwitch } from '@zonofi/zo-components';
import React, { useState } from 'react';
import './agent-settings.scss';

export const AgentSettings: React.FC = () => {
  const [disableAllSwitch, setDisableAllSwitch] = useState(false);
  return (
    <div className="agent-settings">
      <div className="agent-settings-item">
        <div className="agent-settings-content">
          <div className="primary-font-semibold seller-font-size-sub-heading">
            Disable All Bot Responses
          </div>
          <div className="primary-font-regular seller-font-size-medium">
            Turn off all automated replies from the AI Agent for every
            customer.Use this when you want to pause auto-replies from BOT and
            manage conversations manually.
          </div>
        </div>
        <ZoSwitch
          checked={disableAllSwitch}
          onClick={() => setDisableAllSwitch(!disableAllSwitch)}
          color="#2ABB7F"
        />
      </div>
    </div>
  );
};
