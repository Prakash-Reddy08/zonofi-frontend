import { colors, LinearGradientCard } from '@zonofi/shared';
import React, { useState, useEffect } from 'react';
import _ from 'lodash';
import {
  CfaList,
  CfaDetailsDrawer,
} from '@zonofi/commerce-sales-settings-stack';
import { FloatingNav } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  Location,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';

export const CfaScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [fetch, response] = useLazyGetAllLocationsQuery();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [data, setData] = useState<Location[]>([]);

  useEffect(() => {
    fetch({ workspaceId: workspaceId });
  }, [workspaceId]);

  useEffect(() => {
    if (response?.isSuccess) {
      setData(response.data.locations);
    }
  }, [response]);

  const onOpenDrawer = (id: string) => {
    setOpen(true);
    setSelectedId(id);
  };

  const onCloseDrawer = () => {
    setOpen(false);
    setSelectedId('');
    fetch({ workspaceId: workspaceId });
  };

  return (
    <>
      <LinearGradientCard
        cardStyle={{ flex: 1, justifyContent: 'space-between' }}
      >
        <CfaList onOpenDrawer={onOpenDrawer} data={data} />
        <FloatingNav
          onPress={() => {
            onOpenDrawer('');
          }}
        />
      </LinearGradientCard>
      <CfaDetailsDrawer
        open={open}
        onClose={onCloseDrawer}
        locationId={selectedId}
      />
    </>
  );
};
