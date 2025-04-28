import React from 'react';
export const getTaskTag = (status: string) => {
  switch (status?.toLowerCase()) {
    case 'processing':
      return (
        <div
          style={{
            padding: 2,
            backgroundColor: '#CBC3E3',
            borderRadius: 4,
            paddingInline: 4,
          }}
        >
          <div style={{ color: '#5100C6', fontSize: 12, fontWeight: 'bold' }}>
            {status}
          </div>
        </div>
      );
    case 'uploading':
      return (
        <div
          style={{
            padding: 2,
            backgroundColor: '#d6d4fa',
            borderRadius: 4,
            paddingInline: 4,
          }}
        >
          <div style={{ color: '#3356E8', fontSize: 12, fontWeight: 'bold' }}>
            {status}
          </div>
        </div>
      );
    case 'failed':
      return (
        <div
          style={{
            padding: 2,
            backgroundColor: '#FFD6D2',
            borderRadius: 4,
            paddingInline: 4,
          }}
        >
          <div style={{ color: '#C93631', fontSize: 12, fontWeight: 'bold' }}>
            {status}
          </div>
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
        >
          <div style={{ color: '#4F9E52', fontSize: 12, fontWeight: 'bold' }}>
            {status}
          </div>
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
        >
          <div style={{ color: '#B27800', fontSize: 12, fontWeight: 'bold' }}>
            {status}
          </div>
        </div>
      );
    case 'analysed':
    case 'analyzed':
      return (
        <div
          style={{
            padding: 2,
            backgroundColor: '#4F9E521A',
            borderRadius: 4,
            paddingInline: 4,
          }}
        >
          <div style={{ color: '#4F9E52', fontSize: 12, fontWeight: 'bold' }}>
            {status}
          </div>
        </div>
      );
    default:
      return <div style={{}}>-</div>;
  }
};
