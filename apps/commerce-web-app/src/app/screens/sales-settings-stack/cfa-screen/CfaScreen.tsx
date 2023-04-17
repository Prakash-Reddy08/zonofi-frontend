import { LinearGradientCard, Pagination } from '@zonofi/shared';
import React, { useState, useEffect } from 'react';
import _ from 'lodash';
import {
  CfaList,
  CfaDetailsDrawer,
  UpdateProps,
} from '@zonofi/commerce-sales-settings-stack';
import { FloatingNav } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  Location,
  useAppSelector,
  useLazyGetAllLocationsQuery,
} from '@zonofi/seller-rtk-store';
import { View } from 'react-native';

export const CfaScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [cfaCode, setCfaCode] = useState('');
  const [fetch, response] = useLazyGetAllLocationsQuery();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [data, setData] = useState<Location[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const pageSize = 20;
  useEffect(() => {
    fetch({ workspaceId: workspaceId, pageNo: pageNo, pageSize: pageSize });
  }, [workspaceId]);

  useEffect(() => {
    if (response?.isSuccess) {
      setData(response.data?.cfas);
    }
  }, [response]);

  const onOpenDrawer = (obj: UpdateProps) => {
    setOpen(true);
    setSelectedId(obj.id);
    setCfaCode(obj.cfaCode);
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
        <View style={{ alignItems: 'flex-end' }}>
          <Pagination
            startRecord={response.data?.startRecord}
            endRecord={response.data?.endRecord}
            totalRecords={response.data?.totalRecords}
            pageNo={pageNo}
            lastPage={Math.ceil(response.data?.totalRecords / pageSize)}
          />
        </View>
        <CfaList onOpenDrawer={onOpenDrawer} data={data} />
        <FloatingNav
          onPress={() => {
            onOpenDrawer({id: '', cfaCode: ''});
          }}
        />
      </LinearGradientCard>
      <CfaDetailsDrawer
        open={open}
        cfaCode={cfaCode}
        onClose={onCloseDrawer}
        locationId={selectedId}

      />
    </>
  );
};
