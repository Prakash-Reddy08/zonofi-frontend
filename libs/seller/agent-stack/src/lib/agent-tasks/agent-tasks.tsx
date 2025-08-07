import React, { useEffect, useState } from 'react';
import { TaskItem } from '../task-item/task-item';
import { Backdrop } from '@zonofi/zo-components/backdrop';
import {
  TaskItemData,
  useAgentSettings,
} from '../agent-settings/use-agent-settings';
import { AgentGuidanceTaskEnum } from '@zonofi/seller-rtk-store';
import Skeleton from '@mui/material/Skeleton';
import { SHARED_PNGS } from '@zonofi/shared';

export const AgentTasks: React.FC = () => {
  const {
    getAgentSettings,
    updateAgentSettings,
    settingsResponse,
    updateTasksData,
  } = useAgentSettings();

  const [tasks, setTasks] = useState<TaskItemData[]>([]);

  useEffect(() => {
    getAgentSettings({ includeTasks: true });
  }, []);

  useEffect(() => {
    if (settingsResponse?.isSuccess && settingsResponse?.data) {
      const updatedTasks = updateTasksData(settingsResponse?.data?.tasks || []);
      setTasks(updatedTasks);
    }
  }, [settingsResponse]);

  const toogleSetting = (id: AgentGuidanceTaskEnum) => {
    const updatedTasks = tasks.map((item) => ({
      ...item,
      enabled: item.id === id ? !item.enabled : item.enabled,
    }));
    setTasks(updatedTasks);
    const tasksPayload = updatedTasks.map(({ id, enabled }) => ({
      id,
      enabled,
    }));
    updateAgentSettings({ tasks: tasksPayload });
  };

  return (
    <div className="agent-settings">
      <div className="agent-settings-item width-80">
        <Backdrop className="info-placeholder">
          <img
            src={SHARED_PNGS.AgentTasksPlaceholder}
            height={80}
            width={80}
            alt=""
          />
          <div className="info-placeholder-content">
            <div className="primary-font-semibold seller-font-size-sub-heading">
              Configure ZÖAI Knowledge Responses
            </div>
            <div className="primary-font-regular seller-font-size-medium">
              Control how ZÖAI responds to buyer queries by enabling or
              disabling specific knowledge domains. For each topic — like
              invoices, payments, dispatch, or campaigns — ZÖAI will refer to
              your uploaded documents to generate accurate answers when enabled.
              Disabling a topic will prevent the bot from responding to queries
              related to it. Use this to customize ZÖAI’s behavior based on your
              business preferences, data readiness, or specific operational
              flows.
            </div>
          </div>
        </Backdrop>
      </div>
      {settingsResponse?.isLoading
        ? [...Array.from({ length: 6 })].map((_, idx) => (
            <Skeleton
              key={idx}
              animation="wave"
              variant="rounded"
              height={100}
              width={'80%'}
              style={{ borderRadius: 8 }}
            />
          ))
        : tasks.map(({ description, enabled, id, title }) => (
            <TaskItem
              className="width-80"
              title={title}
              description={description}
              state={enabled}
              toggleState={() => toogleSetting(id)}
            />
          ))}
    </div>
  );
};
