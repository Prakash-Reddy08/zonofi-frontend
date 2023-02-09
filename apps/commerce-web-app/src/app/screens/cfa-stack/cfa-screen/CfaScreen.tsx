import { LinearGradientCard } from '@zonofi/shared';
import React from 'react';
import _ from 'lodash';
import { CfaList } from '@zonofi/commerce-cfa-stack';

export const CfaScreen: React.FC = () => {
  return (
    <LinearGradientCard
      cardStyle={{ flex: 1, justifyContent: 'space-between' }}
    >
      <CfaList />
    </LinearGradientCard>
  );
};
