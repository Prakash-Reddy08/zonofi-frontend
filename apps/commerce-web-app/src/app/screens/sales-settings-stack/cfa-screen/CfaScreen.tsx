import { LinearGradientCard } from '@zonofi/shared';
import React, { useState } from 'react';
import _ from 'lodash';
import { CfaList, CfaDetailsDrawer } from '@zonofi/commerce-cfa-stack';

export const CfaScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const onOpenDrawer = (id: string) => {
    setOpen(true);
    setSelectedId(id);
  };
  const onCloseDrawer = () => {
    setOpen(false);
    setSelectedId('');
  };
  return (
    <>
      <LinearGradientCard
        cardStyle={{ flex: 1, justifyContent: 'space-between' }}
      >
        <CfaList onOpenDrawer={onOpenDrawer} />
      </LinearGradientCard>
      <CfaDetailsDrawer
        open={open}
        onClose={onCloseDrawer}
        locationId={selectedId}
      />
    </>
  );
};
