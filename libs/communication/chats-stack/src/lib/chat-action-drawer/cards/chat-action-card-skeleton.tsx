import React, { useContext, useMemo } from 'react';
import { Skeleton } from '@mui/material';
import { ThemeContext, colors } from '@zonofi/shared';
import { ActionCardWrapper } from './action-card-wrapper';

export const ChatActionCardSkeleton: React.FC<any> = () => {
  return (
    <div>
      {Array.apply(null, Array(8)).map((val, index) => {
        return (
          <div style={{ marginBottom: 10 }}>
            <ActionCardWrapper selected={false} key={index}>
              <div>
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 12, marginBottom: '5px' }}
                  width={170}
                />
              </div>
              <div>
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 16, marginBottom: '5px' }}
                  width={150}
                />
              </div>
              <div style={{ display: 'flex', marginBottom: '5px' }}>
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 12 }}
                  width={100}
                />
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 12, marginLeft: 2 }}
                  width={100}
                />
              </div>

              <div
                style={{
                  background: colors.gray.opacity20,
                  height: 1,
                  width: '100%',
                  marginTop: 8,
                  marginBottom: 8,
                }}
              />

              <div>
                <Skeleton
                  animation="wave"
                  variant="text"
                  sx={{ fontSize: 12 }}
                  width={100}
                />
              </div>
            </ActionCardWrapper>
          </div>
        );
      })}
    </div>
  );
};
