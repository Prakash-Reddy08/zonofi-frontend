import React from 'react';
import { Tooltip } from '@mui/material';
import { getToolTipMap } from './get-tool-tip';

export const getToolTip = (scheme: any) => {
  const value = getToolTipMap(scheme);
  return (
    <Tooltip title={value.title}>
      <div
        style={{
          backgroundColor: value.bgColor,
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 4,
          paddingRight: 3,
          paddingLeft: 3,
          paddingTop: 2,
          paddingBottom: 2,
          width: '5vw',
          gap: 2,
        }}
      >
        {/* <img src={value.image} style={{ height: 16, width: 16 }} alt="" /> */}
        <p
          className="primary-font-regular"
          style={{
            fontSize: 10,
            color: value.color,
            margin: 0,
            padding: 0,
          }}
        >
          {value.text}
        </p>
      </div>
    </Tooltip>
  );
};
