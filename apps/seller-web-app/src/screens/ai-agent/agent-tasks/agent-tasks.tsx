import React from 'react';
import { TaskItem } from '../task-item';
import { Backdrop } from '@zonofi/zo-components/backdrop';

export const AgentTasks: React.FC = () => {
  return (
    <div className="agent-settings">
      <div className="agent-settings-item width-80">
        <Backdrop className="agent-settings-placeholder">
          <div className="primary-font-semibold seller-font-size-sub-heading">
            Configure ZÖAI Knowledge Responses
          </div>
          <div className="primary-font-regular seller-font-size-medium">
            Control how ZÖAI responds to buyer queries by enabling or disabling
            specific knowledge domains. For each topic — like invoices,
            payments, dispatch, or campaigns — ZÖAI will refer to your uploaded
            documents to generate accurate answers when enabled. Disabling a
            topic will prevent the bot from responding to queries related to it.
            Use this to customize ZÖAI’s behavior based on your business
            preferences, data readiness, or specific operational flows.
          </div>
        </Backdrop>
      </div>
      <TaskItem
        className="width-80"
        title={'Disable All Bot Responses'}
        description={
          'Turn off all automated replies from the AI Agent for every customer.Use this when you want to pause auto-replies from BOT and manage conversations manually.'
        }
        state={false}
        toggleState={() => {}}
      />
    </div>
  );
};
