import { Typography } from '@mui/material';
import React from 'react';

export const BodyPreview = ({
  title,
  text,
}: {
  title: string;
  text: string;
}) => {
  const titleStyle = {
    padding: '4px 12px',
    lineHeight: '20px',
    background: '#F5F5F5',
    marginBottom: '3px',
  } as const;
  return (
    <>
      <Typography
        fontSize={'14px'}
        fontFamily={'Seogoe-UI-VF'}
        fontStyle={'normal'}
        fontWeight={'400'}
        style={titleStyle}
      >
        {text}
      </Typography>
    </>
  );
};
