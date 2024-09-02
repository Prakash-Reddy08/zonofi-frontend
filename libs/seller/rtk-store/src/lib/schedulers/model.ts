import { FrequencyEnum } from '../reports/model';

export interface CreateSchedulerRequest {
  workspaceId: string;
  reportId?: string;
  frequency: string;
  sellerWorkspaceId: string;
  scheduleTimings: {
    date?: string;
    time?: string;
    day?: string;
  };
  filters?: {
    filter: string;
    type: string;
    value: string[] | string | boolean;
    name: string[];
  }[];
  recepientIds: {
    name: string;
    id: string;
  }[];
  schedulerId?: string;
  isArchived: boolean;
  deactivate?: boolean;
}

export interface CreateSchedulerResponse {
  msg: string;
  message: string[];
  error: string;
  statusCode: number;
}

export interface SchedulersRequest {
  sellerWorkspaceId: string;
  isSeller?: boolean;
  reportId: string;
}

export interface Scheduler {
  id: string;
  createdDate: string;
  updatedDate: string;
  workspaceId: string;
  reportId: string;
  frequency: FrequencyEnum;
  scheduleTimings: {
    monthlyDate: string;
    weeklyDay: string;
    time: string;
  };
  filters: {
    type: string;
    value: string[];
    filter: string;
    name: string[];
  }[];
  recepientIds: {
    name: string;
    id: string;
  }[];
  isActive: number;
  isArchived: number;
}

export interface activeSchedulersRequest {
  workspaceId: string;
  schedulerId: string;
  sellerWorkspaceId: string;
}
export interface activeSchedulersResponse {}
