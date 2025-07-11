import { Card, Typography } from '@mui/material';
import React from 'react';

export const ButtonPreview = ({
  buttons,
}: {
  buttons: string[] | undefined;
}) => {
  const buttonStyle = {
    width: '100%',
    display: 'flex',
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    height: '30px',
    marginTop: '5px',
    backgroundColor: '#32A7E8',
    color: '#FFFFFF',
    boxSizing: 'border-box',
    padding: '5px 5px',
  } as const;

  return (
    // eslint-disable-next-line react/jsx-no-useless-fragment
    <>
      {buttons &&
        buttons?.map((button) => {
          return (
            <Card
              variant="elevation"
              sx={buttonStyle}
              className="primary-font-semibold"
            >
              <Typography
                align="center"
                fontSize={'14px'}
                lineHeight={'20px'}
                fontWeight={600}
              >
                {button}
              </Typography>
            </Card>
          );
        })}
    </>
  );
};
