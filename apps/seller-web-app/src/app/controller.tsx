import { getCurrentTourId, useAppSelector } from '@zonofi/seller-rtk-store';
import { JTBDTourController, TourController } from '@zonofi/seller-tour-stack';
import React from 'react';

export const Controller = () => {
  const currentTourId = useAppSelector(getCurrentTourId);

  switch (currentTourId) {
    case 'user_tour':
      return <TourController />;
    case 'order_management':
      return <JTBDTourController />;
    default:
      return <TourController />;
  }
};
