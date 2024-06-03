import React, { useContext } from 'react';
import { Skeleton } from '@mui/material';
import { ThemeContext } from '../contexts/ThemeContext';

export const ChartSkeleton: React.FC = () => {
  return <Skeleton animation="wave" variant="text" sx={{ flex: '1 1 0' }} />;
};
