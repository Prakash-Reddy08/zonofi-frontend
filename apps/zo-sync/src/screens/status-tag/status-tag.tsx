import React from 'react';
import { ListErpUploadsStatus } from '@zonofi/sync-store';

export const getStatusTag = (status) => {
  const statusMap = {
    [ListErpUploadsStatus.COLUMN_MAPPING_NOT_FOUND]: {
      text: 'COLUMN MAPPING NOT FOUND',
      bgColor: '#5100C61A',
      textColor: '#5100C6',
    },
    [ListErpUploadsStatus.COLUMN_MAPPING_FOUND]: {
      text: 'COLUMN MAPPING FOUND',
      bgColor: '#4F9E521A',
      textColor: '#4F9E52',
    },
    [ListErpUploadsStatus.ANALYSED]: {
      text: 'ANALYSED',
      bgColor: '#4F9E521A',
      textColor: '#4F9E52',
    },
    [ListErpUploadsStatus.PREPARING]: {
      text: 'PREPARING',
      bgColor: '#5100C61A',
      textColor: '#5100C6',
    },
    [ListErpUploadsStatus.PROCESSING]: {
      text: 'PROCESSING',
      bgColor: '#5100C61A',
      textColor: '#5100C6',
    },
    [ListErpUploadsStatus.READY_TO_PROCESS]: {
      text: 'READY TO PROCESS',
      bgColor: '#4F9E521A',
      textColor: '#4F9E52',
    },
    [ListErpUploadsStatus.TRANSFORMED]: {
      text: 'TRANSFORMED',
      bgColor: '#5100C61A',
      textColor: '#5100C6',
    },
    [ListErpUploadsStatus.COMPLETED]: {
      text: 'COMPLETED',
      bgColor: '#4F9E521A',
      textColor: '#4F9E52',
    },
    [ListErpUploadsStatus.CONFIRMED]: {
      text: 'CONFIRMED',
      bgColor: '#5100C61A',
      textColor: '#5100C6',
    },
    [ListErpUploadsStatus.SENTTOQUEUE]: {
      text: 'PROCESSING',
      bgColor: '#5100C61A',
      textColor: '#5100C6',
    },
    [ListErpUploadsStatus.SKIPPED]: {
      text: 'SKIPPED',
      bgColor: '#8A2BE21A',
      textColor: '#8A2BE2',
    },
    [ListErpUploadsStatus.FAILED]: {
      text: 'FAILED',
      bgColor: '#c936311a',
      textColor: '#c93631',
    },
    [ListErpUploadsStatus.SUCCESSFUL]: {
      text: 'SUCCESSFUL',
      bgColor: '#4F9E521A',
      textColor: '#4F9E52',
    },
    [ListErpUploadsStatus.MAPPING_NOT_FOUND]: {
      text: 'NEW PRICE LIST',
      bgColor: '#8C3CFF1A',
      textColor: '#8C3CFF',
    },
    [ListErpUploadsStatus.EXISTING]: {
      text: 'EXISTING',
      bgColor: '#DBE9FF',
      textColor: '#0067FF',
    },
  };

  const statusData = statusMap[status] || {
    text: '-',
    bgColor: '#ccc',
    textColor: '#000',
  };

  return (
    <span
      style={{
        padding: '4px 7px',
        backgroundColor: statusData.bgColor,
        borderRadius: 4,
        color: statusData.textColor,
        fontSize: 10,
      }}
    >
      {statusData.text}
    </span>
  );
};
