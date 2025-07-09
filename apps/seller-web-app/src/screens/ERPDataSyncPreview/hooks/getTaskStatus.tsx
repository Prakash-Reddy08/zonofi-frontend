import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';

export const getTaskTag = (status) => {
  const { theme } = useContext(ThemeContext);
  const parentStyle = {
    padding: 2,
    borderRadius: 4,
    paddingLeft: 4,
    paddingRight: 4,
  };
  switch (status?.toLowerCase()) {
    case 'processing':
    case 'confirmed':
      return (
        <div
          style={{
            ...parentStyle,
            backgroundColor: '#CBC3E3',
          }}
        >
          <span
            style={{
              color: '#5100C6',
              fontSize: 12,
              ...theme.fontConfig?.bold,
            }}
          >
            {status}
          </span>
        </div>
      );
    case 'uploading':
      return (
        <div
          style={{
            ...parentStyle,
            backgroundColor: '#d6d4fa',
          }}
        >
          <span
            style={{
              color: '#3356E8',
              fontSize: 12,
              ...theme.fontConfig?.bold,
            }}
          >
            {status}
          </span>
        </div>
      );
    case 'failed':
      return (
        <div
          style={{
            ...parentStyle,
            backgroundColor: '#FFD6D2',
          }}
        >
          <span
            style={{
              color: '#C93631',
              fontSize: 12,
              ...theme.fontConfig?.bold,
            }}
          >
            {status}
          </span>
        </div>
      );
    case 'success':
    case 'successful':
      return (
        <div
          style={{
            ...parentStyle,
            backgroundColor: '#E0FFD2',
          }}
        >
          <span
            style={{
              color: '#4F9E52',
              fontSize: 12,
              ...theme.fontConfig?.bold,
            }}
          >
            {status}
          </span>
        </div>
      );
    case 'skipped':
      return (
        <div
          style={{
            ...parentStyle,
            backgroundColor: '#FFF3DC',
          }}
        >
          <span
            style={{
              color: '#B27800',
              fontSize: 12,
              ...theme.fontConfig?.bold,
            }}
          >
            {status}
          </span>
        </div>
      );
    case 'sent_to_queue':
      return (
        <div
          style={{
            ...parentStyle,
            backgroundColor: '#FFF3DC',
          }}
        >
          <span
            style={{
              color: '#B27800',
              fontSize: 12,
              ...theme.fontConfig?.bold,
            }}
          >
            SENT TO QUEUE
          </span>
        </div>
      );
    default:
      return <div style={{}}>-</div>;
  }
};
