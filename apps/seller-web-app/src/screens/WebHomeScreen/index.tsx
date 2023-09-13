import React, { useEffect, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { TopHeader } from './TopHeader';
import { CustomerInfoHeader } from './CustomerInfoHeader';
import { AcceptInviteModal, PendingInvite } from '@zonofi/seller-components';
import { PrincipalCard } from './PrincipalCard';
import {
  PrincipalInvite,
  getLinkedWorkspaces,
  getSelectedPrincipal,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCustomerSummaryQuery,
  useLazyGetPrincipalInviteQuery,
} from '@zonofi/seller-rtk-store';

export const WebHomeScreen = () => {
  const { theme } = useContext(ThemeContext);
  const linkedWorkspaces = useAppSelector(getLinkedWorkspaces);
  const selectedPrincipal = useAppSelector(getSelectedPrincipal);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchCustomerSummary, customerSummaryResponse] =
    useLazyGetCustomerSummaryQuery();
  const [fetchPrincipalInvites, fetchPrincipalInvitesResponse] =
    useLazyGetPrincipalInviteQuery();
  const [pendingInvites, setPendingInvites] = useState<PrincipalInvite[]>([]);
  const [selectedInvite, setSelectedInvite] = useState<PrincipalInvite>(null);
  const [modalActive, setModalActive] = useState(false);

  // const inviteSuccess = (id: string) => {
  //   const newList = pendingInvites.filter((x) => x.id !== id);
  //   setPendingInvites(newList);
  // };

  useEffect(() => {
    fetchPrincipalInvites();

    fetchCustomerSummary({
      customerWorkspaceId: workspaceId,
      principalWorkspaceId: selectedPrincipal?.principalWorkspaceId ?? '',
    });
  }, []);

  useEffect(() => {
    if (
      fetchPrincipalInvitesResponse?.isSuccess &&
      fetchPrincipalInvitesResponse?.data
    ) {
      const principalInvite = fetchPrincipalInvitesResponse?.data?.filter((i) =>
        ['P', 'N', 'pending'].includes(i.status)
      );
      setPendingInvites(principalInvite);
    }
  }, [fetchPrincipalInvitesResponse]);

  return (
    <LinearGradient
      colors={Object.values(theme.linearGradient)}
      start={{ y: 0.0, x: 0.0 }}
      end={{ y: 1.0, x: 0.0 }}
      style={{
        flex: 1,
        paddingHorizontal: 20,
      }}
    >
      <View style={[styles.gap20, { flex: 1, marginTop: 30 }]}>
        <TopHeader />
        <CustomerInfoHeader />
        {pendingInvites.length ? (
          <FlatList
            horizontal
            showsHorizontalScrollIndicator={false}
            data={pendingInvites}
            style={{ minHeight: 80, maxHeight: 90 }}
            renderItem={({ item, index }) => {
              return (
                <View key={index} style={{ paddingRight: 10 }}>
                  <PendingInvite
                    principalName={item?.senderWorkspace?.spaceName}
                    setInviteVisible={(id) => {
                      setPendingInvites(
                        pendingInvites.filter((x) => x.id !== id)
                      );
                    }}
                    selectedId={item.id}
                    onAcceptInvite={(id) => {
                      setSelectedInvite(
                        pendingInvites.find((x) => x.id === id)
                      );
                      setModalActive(true);
                    }}
                  />
                </View>
              );
            }}
          />
        ) : null}
        <Text
          style={[
            {
              ...theme.fontConfig.semiBold,
              fontSize: 20,
              paddingHorizontal: 20,
            },
          ]}
        >
          {' '}
          Connected Principals ({linkedWorkspaces?.length ?? 0}){' '}
        </Text>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '30% 30% 30%',
            justifyContent: 'space-between',
            overflowY: 'auto',
          }}
        >
          {linkedWorkspaces?.map((item) => (
            <PrincipalCard
              principal={item}
              customerSummary={customerSummaryResponse?.data?.find(
                (x) => x?.workspaceId === item?.principalWorkspaceId
              )}
            />
          ))}
        </div>
      </View>
      {modalActive && selectedInvite && (
        <AcceptInviteModal
          setModalActive={setModalActive}
          selectedInvite={selectedInvite}
          fetchPrincipalInvites={fetchPrincipalInvites}
        />
      )}
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  flexRow: {
    flexDirection: 'row',
    width: '100%',
  },
  gap20: {
    // @ts-ignore
    gap: 20,
  },
});
