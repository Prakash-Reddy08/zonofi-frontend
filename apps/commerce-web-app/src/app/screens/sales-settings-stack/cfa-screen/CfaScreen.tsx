import { LinearGradientCard, Pagination, ThemeContext } from '@zonofi/shared';
import React, { useState, useEffect, useContext } from 'react';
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
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

export const CfaScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [fetch, response] = useLazyGetAllLocationsQuery();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [data, setData] = useState<Location[]>([]);
  const [pageNo, setPageNo] = useState(1);
  const pageSize = 20;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  useEffect(() => {
    fetch({ workspaceId: workspaceId, pageNo: pageNo, pageSize: pageSize });
  }, [workspaceId]);

  useEffect(() => {
    if (response?.isSuccess) {
      setData(response.data?.cfas);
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
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{ flex: 1 }}
    >
      <LinearGradientCard
        cardStyle={{
          flex: 1,
          justifyContent: 'space-between',
          width: '99%',
          height: '98%',
          borderRadius: 10,
          marginHorizontal: 10,
          marginBottom: 10,
          marginTop: 20,
        }}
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
            onOpenDrawer('');
          }}
        />
      </LinearGradientCard>
      <CfaDetailsDrawer
        open={open}
        onClose={onCloseDrawer}
        locationId={selectedId}
      />
    </LinearGradient>
  );
};
