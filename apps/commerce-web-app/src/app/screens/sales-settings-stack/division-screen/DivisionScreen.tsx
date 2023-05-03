import { LinearGradientCard, ThemeContext } from '@zonofi/shared';
import React, { useState, useEffect, useContext } from 'react';
import _ from 'lodash';
import {
  DivisionList,
  DivisionDetailsDrawer,
} from '@zonofi/commerce-sales-settings-stack';
import { FloatingNav } from '@zonofi/commerce-design-system';
import {
  Division,
  getPrincipalWorkspaceDetails,
  useAppSelector,
  useLazyGetDivisionsQuery,
} from '@zonofi/seller-rtk-store';
import LinearGradient from 'react-native-linear-gradient';

export const DivisionScreen: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState('');
  const [fetch, response] = useLazyGetDivisionsQuery();
  const workspaceId = useAppSelector(getPrincipalWorkspaceDetails)?.sellerId;
  const [data, setData] = useState<Division[]>([]);
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  useEffect(() => {
    fetch({ workspaceId: workspaceId });
  }, [workspaceId]);

  useEffect(() => {
    if (response?.isSuccess) {
      setData(response.data?.divisions);
    }
  }, [response]);

  const onOpenDrawer = (id: string) => {
    setSelectedId(id);
    setOpen(true);
  };

  const onCloseDrawer = () => {
    setSelectedId('');
    setOpen(false);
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
        <DivisionList onOpenDrawer={onOpenDrawer} data={data} />
        <FloatingNav
          onPress={() => {
            onOpenDrawer('');
          }}
        />
      </LinearGradientCard>
      <DivisionDetailsDrawer
        open={open}
        onClose={onCloseDrawer}
        divisionId={selectedId}
      />
    </LinearGradient>
  );
};
