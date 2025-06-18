import React from 'react';
export const getTaskTag = (status: string) => {
  switch (status?.toLowerCase()) {
    case 'failed':
      return (
        <div
          style={{
            padding: 2,
            backgroundColor: '#FFD6D2',
            borderRadius: 4,
            paddingInline: 4,
          }}
          className="primary-font-regular"
        >
          <div style={{ color: '#C93631', fontSize: 12 }}>{status}</div>
        </div>
      );
    case 'success':
    case 'successful':
      return (
        <div
          style={{
            padding: 2,
            backgroundColor: '#E0FFD2',
            borderRadius: 4,
            paddingInline: 4,
          }}
          className="primary-font-regular"
        >
          <div style={{ color: '#4F9E52', fontSize: 12 }}>{status}</div>
        </div>
      );
    case 'skipped':
      return (
        <div
          style={{
            padding: 2,
            backgroundColor: '#FFF3DC',
            borderRadius: 4,
            paddingInline: 4,
          }}
          className="primary-font-regular"
        >
          <div style={{ color: '#B27800', fontSize: 12 }}>{status}</div>
        </div>
      );
    default:
      return <div style={{}}>{status}</div>;
  }
};
