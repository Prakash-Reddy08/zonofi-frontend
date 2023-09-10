import React, { Fragment } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { FlatList, ScrollView, StyleSheet, Text } from 'react-native';
import { View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { TopHeader } from './TopHeader';
import { CustomerInfoHeader } from './CustomerInfoHeader';
import { PendingInvite } from '@zonofi/seller-components';
import { PrincipalCard } from './PrincipalCard';

const mockInvite = [
  {
    id: '123',
    senderWorkspace: {
      spaceName: 'Sridhar',
    },
  },
  {
    id: '234123413',
    senderWorkspace: {
      spaceName: 'Zono India',
    },
  },
  {
    id: '54321',
    senderWorkspace: {
      spaceName: 'Ashraf',
    },
  },
  {
    id: 'afadfa',
    senderWorkspace: {
      spaceName: 'Vinay',
    },
  },
];

export const WebHomeScreen = () => {
  const { theme } = useContext(ThemeContext);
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
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={mockInvite}
          ListFooterComponent={
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Text>Footer</Text>
            </View>
          }
          style={{ maxHeight: 80 }}
          renderItem={({ item, index }) => {
            return (
              <View key={index} style={{ paddingRight: 10 }}>
                <PendingInvite
                  principalName={item?.senderWorkspace?.spaceName}
                  setModalVisible={() => {}}
                  selectedId={item.id}
                  inviteSuccess={() => {}}
                />
              </View>
            );
          }}
        />
        <Text style={[{ ...theme.fontConfig.semiBold, fontSize: 20 }]}>
          {' '}
          Connected Principals (6){' '}
        </Text>
      <PrincipalCard />
      </View>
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
