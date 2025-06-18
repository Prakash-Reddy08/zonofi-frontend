import React from 'react';
export const getHistoryTaskTag = (status: string) => {
  switch (status?.toLowerCase()) {
    case 'uploading':
      return (
        <div
          style={{
            padding: 2,
            backgroundColor: '#d6d4fa',
            borderRadius: 4,
            paddingInline: 4,
          }}
          className="primary-font-regular"
        >
          <div style={{ color: '#3356E8', fontSize: 12 }}>{status}</div>
        </div>
      );
    case 'failed':
      return (
        <div
          style={{
            padding: 2,
            backgroundColor: '#F7CFC5',
            borderRadius: 4,
            paddingInline: 4,
          }}
          className="primary-font-regular"
        >
          <div style={{ color: '#631805', fontSize: 12 }}>{status}</div>
        </div>
      );
    case 'success':
    case 'successful':
    case 'confirmed':
    case 'completed':
      return (
        <div
          style={{
            padding: 2,
            backgroundColor: '#CCEFE0',
            borderRadius: 4,
            paddingInline: 4,
          }}
          className="primary-font-regular"
        >
          <div style={{ color: '#262626', fontSize: 12 }}>{status}</div>
        </div>
      );
    case 'skipped':
    case 'sent_to_queue':
      return (
        <div
          style={{
            padding: 2,
            backgroundColor: '#FFEBC2',
            borderRadius: 4,
            paddingInline: 4,
          }}
          className="primary-font-regular"
        >
          <div style={{ color: '#734D00', fontSize: 12 }}>{status}</div>
        </div>
      );

    case 'processing':
    case 'analysed':
    case 'analyzed':
      return (
        <div
          style={{
            padding: 2,
            backgroundColor: '#E3D0FF',
            borderRadius: 4,
            paddingInline: 4,
          }}
          className="primary-font-regular"
        >
          <div style={{ color: '#262626', fontSize: 12 }}>{status}</div>
        </div>
      );
    case 'transformed':
    case 'extracted':
      return (
        <div
          style={{
            padding: 2,
            backgroundColor: '#E6F0FF',
            borderRadius: 4,
            paddingInline: 4,
          }}
          className="primary-font-regular"
        >
          <div style={{ color: '#0067FF', fontSize: 12 }}>{status}</div>
        </div>
      );
    default:
      return <div style={{}}>{status}</div>;
  }
};
