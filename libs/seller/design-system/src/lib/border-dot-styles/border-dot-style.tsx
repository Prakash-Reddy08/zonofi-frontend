import React, { CSSProperties } from 'react';
import { Box } from '@mui/material';

interface BorderDotStyleProps {
  borderWidth?: number;
  endPointShape?: 'box' | 'circle';
  endpointDimentions?: number;
  marginVertical?: number;
  marginHorizontal?: number;
}
export const BorderDotStyle: React.FC<BorderDotStyleProps> = ({
  borderWidth = 2,
  endPointShape = 'box',
  endpointDimentions = 6,
  marginVertical = 1,
  marginHorizontal = 1,
}) => {
  return (
    <div style={{ width: '100%' }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          my: marginVertical,
        }}
      >
        {/* Left diamond */}
        <Box
          sx={{
            width: `${endpointDimentions}px`,
            height: `${endpointDimentions}px`,
            backgroundColor: 'grey.400',
            transform: 'rotate(45deg)',
            ...(endPointShape === 'circle' && {
              borderRadius: '50%',
            }),
          }}
        />

        {/* Dashed line */}
        <Box
          sx={{
            flex: 1,
            borderBottom: `${borderWidth}px dashed lightgrey`,
            mx: marginHorizontal,
          }}
        />

        {/* Right diamond */}
        <Box
          sx={{
            width: `${endpointDimentions}px`,
            height: `${endpointDimentions}px`,
            backgroundColor: 'grey.400',
            transform: 'rotate(45deg)',
            ...(endPointShape === 'circle' && {
              borderRadius: '50%',
            }),
          }}
        />
      </Box>
    </div>
  );
};
