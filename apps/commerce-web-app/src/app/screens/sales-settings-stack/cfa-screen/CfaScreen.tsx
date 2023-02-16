import { colors, LinearGradientCard } from '@zonofi/shared';
import React, { useState, useEffect } from 'react';
import _ from 'lodash';
import { CfaList, CfaDetailsDrawer } from '@zonofi/commerce-cfa-stack';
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
  const [editable, setEditable] = useState(false);
  const [fetch, response] = useLazyGetAllLocationsQuery();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [data, setData] = useState<Location[]>([]);

  useEffect(() => {
    fetch({ workspaceId: workspaceId });
  }, [workspaceId]);

  useEffect(() => {
    if (response?.isSuccess) {
      setData(
        response.data.locations.map((x) => {
          return {
            ...x,
            textColor: colors.white.color,
          };
        })
      );
    }
  }, [response]);

  const onOpenDrawer = (id: string) => {
    setOpen(true);
    setSelectedId(id);
    setData(
      data.map((x) => {
        return {
          ...x,
          textColor: x.id === id ? colors.white.color : colors.manatee.color,
        };
      })
    );
  };

  const onEditPress = (id: string) => {
    setEditable(true);
    onOpenDrawer(id);
  };

  const onCloseDrawer = () => {
    if (editable || selectedId === '') {
      fetch({ workspaceId: workspaceId });
    }
    setOpen(false);
    setSelectedId('');
    setData(
      data.map((x) => {
        return { ...x, textColor: colors.white.color };
      })
    );
    setEditable(false);
  };

  return (
    <>
      <LinearGradientCard
        cardStyle={{ flex: 1, justifyContent: 'space-between' }}
      >
        <CfaList
          onOpenDrawer={onOpenDrawer}
          data={data}
          onEditPress={onEditPress}
        />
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
        editable={editable}
      />
    </>
  );
};
