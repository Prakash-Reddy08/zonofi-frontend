import React from 'react';
import { PlanYourBusiness } from './plan-your-business/planYourBusiness';

export const ManagePlans = () => {
  const onPlanSelect = (plan: string) => {
    console.log(plan);
  };
  return <PlanYourBusiness onSelect={onPlanSelect} />;
};
