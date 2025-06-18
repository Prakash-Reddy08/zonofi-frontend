import React from 'react';
import FileCopyIcon from '@mui/icons-material/FileCopy';

export const HeaderPreview = ({
  header,
}: {
  header: { format: string; str: string }[];
}) => {
  const titleStyle = {
    padding: '4px 12px',
    height: '28px',
    background: '#F5F5F5',
    borderRadius: '4px',
    marginBottom: '3px',
  } as const;

  const nonTextHeaders = header.filter((item) => item.format !== 'TEXT');
  const textHeader = header.find((item) => item.format === 'TEXT');

  return (
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <div className="template-preview-header-component">
      {nonTextHeaders.length > 0 && (
        <>
          {nonTextHeaders.map((item, index) => {
            switch (item.format) {
              case 'IMAGE':
                return (
                  <img
                    key={item.str}
                    src={item.str}
                    className="template-preview-header-component-header-preview"
                  />
                );
              case 'VIDEO':
                return (
                  <video
                    key={item.str}
                    controls
                    className="template-preview-header-component-header-preview"
                  >
                    <source src={item.str} type="video/mp4" />
                  </video>
                );
              case 'AUDIO':
                return (
                  <audio
                    key={item.str}
                    controls
                    className="template-preview-header-component-header-preview"
                  >
                    <source src={item.str} type="audio/mpeg" />
                  </audio>
                );
              case 'DOCUMENT':
                return (
                  <div
                    key={item.str}
                    style={{
                      display: 'flex',
                      gap: '10px',
                      fontSize: '14px',
                      lineHeight: '20px',
                    }}
                    className="template-preview-header-component-header-preview"
                  >
                    <FileCopyIcon /> {item.str}
                  </div>
                );
              default:
                return null;
            }
          })}
        </>
      )}
      {textHeader && (
        <div
          className="primary-font-semibold"
          style={{
            display: 'flex',
            fontSize: '14px',
            lineHeight: '20px',
            alignSelf: 'flex-start',
          }}
        >
          {textHeader?.str}
        </div>
      )}
    </div>
  );
};
