import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  getWorkspace,
  useLazyGetPartyLedgerQuery,
} from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';
import { LoadingSpinner } from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { FlatList, Text, View } from 'react-native';
import { Divider } from 'react-native-paper';
import LedgerPartyItem from '../ledger-party-item/ledger-party-item';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
/* eslint-disable-next-line */
export interface LedgerPartyListProps {
  navigateToDetails: (id: string) => void;
}

export const LedgerPartyList: React.FC<LedgerPartyListProps> = ({
  navigateToDetails,
}) => {
  const [fetch, response] = useLazyGetPartyLedgerQuery();
  const workspaceId = useAppSelector(getWorkspace).id;

  React.useEffect(() => {
    if (workspaceId) {
      fetch({ workspaceId: workspaceId });
    }
  }, [workspaceId]);

  const onEmptyList = () => {
    if (response.data) {
      if (
        response.data.clients &&
        response.data.clients.length === 0 &&
        response.data.principals &&
        response.data.principals.length === 0
      ) {
        <View
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            paddingTop: hp(10),
          }}
        >
          <Text
            style={{
              ...fontConfig.default.regular,
              fontSize: 18,
              color: colors.white.color,
            }}
          >
            {Strings.NO_LEDGERS_MSG}
          </Text>
        </View>;
      }
    }
    return null;
  };

  return response.isFetching ? (
    <LoadingSpinner size={'large'} />
  ) : (
    <View style={{ flex: 1 }}>
      {response.data && (
        <View>
          <Text
            style={{
              ...fontConfig.default.semiBold,
              fontSize: 18,
              color: colors.white.color,
            }}
          >
            {Strings.SELECT_PARTY}
          </Text>
          <Text
            style={{
              ...fontConfig.default.regular,
              fontSize: 14,
              color: colors.manatee.color,
            }}
          >
            {Strings.VIEW_INDIVIDUAL_FIRM_DETAILS}
          </Text>
        </View>
      )}
      {response.data?.principals && response.data.principals.length > 0 && (
        <View style={{ flexDirection: 'row', paddingVertical: hp(2) }}>
          <Text
            style={{
              ...fontConfig.default.regular,
              fontSize: 10,
              color: colors.manatee.color,
              letterSpacing: 1.2,
            }}
          >
            {Strings.PRINCIPALS}
          </Text>
          <Divider
            style={{
              backgroundColor: colors.onyx.color,
              height: 5,
              marginVertical: hp(1),
              marginLeft: wp(20),
            }}
          />
        </View>
      )}
      <FlatList
        data={response.data?.principals ?? []}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={onEmptyList}
        renderItem={({ item }) => {
          return (
            <LedgerPartyItem
              customerName={item.customerName}
              id={item.id}
              navigate={navigateToDetails}
            />
          );
        }}
      />
      {response.data?.clients && response.data.clients.length > 0 && (
        <View style={{ flexDirection: 'row' }}>
          <Text
            style={{
              ...fontConfig.default.regular,
              fontSize: 10,
              color: colors.white.color,
              letterSpacing: 1.2,
            }}
          >
            {Strings.CLIENTS}
          </Text>
          <Divider
            style={{
              backgroundColor: colors.onyx.color,
              height: 1,
              marginVertical: hp(1),
              marginLeft: wp(20),
            }}
          />
        </View>
      )}
      <FlatList
        data={response.data?.clients ?? []}
        keyExtractor={(item) => item.id}
        ListEmptyComponent={onEmptyList}
        renderItem={({ item }) => {
          return (
            <LedgerPartyItem
              customerName={item.customerName}
              id={item.id}
              navigate={navigateToDetails}
            />
          );
        }}
      />
    </View>
  );
};

export default LedgerPartyList;
