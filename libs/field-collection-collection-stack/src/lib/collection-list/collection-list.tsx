import { fontConfig, LoadingSpinner } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings, useAppSelector } from '@zonofi/helpers';
import {
  getSelectedCustomerGroup,
  getTeamMember,
  selectCustomerInfo,
  store,
  useLazyGetCustomerGroupByIdQuery,
} from '@zonofi/store';
import _ from 'lodash';
import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { useDispatch } from 'react-redux';
import { ItemCollectionList } from '../item-collection-list/item-collection-list';

export interface CollectionListProps {
  onPress: () => void;
  query?:string;
}

export const CollectionList: React.FC<CollectionListProps> = ({ onPress,query }) => {
  const [fetch, response] = useLazyGetCustomerGroupByIdQuery();
  const customerGroup = useAppSelector((state) =>
    getSelectedCustomerGroup(state)
  );
  const teamMember = getTeamMember(store.getState());
  const dispatch = useDispatch();
  const filteredCustomers = !_.isUndefined(query) ? response?.data?.customers?.filter((x) =>x.companyName.toLowerCase().includes(query.trim().toLowerCase())):response.data?.customers
  console.warn(response?.data?.customers)
  React.useEffect(() => {
    if (customerGroup && teamMember) {
      if (
        customerGroup.customerGroupId &&
        teamMember.teamInviteId &&
        teamMember.senderWorkspace.id
      ) {
        fetch({
          customerGroupId: customerGroup.customerGroupId,
          teamMemberId: teamMember.teamInviteId,
          sellerWorkspaceId: teamMember.senderWorkspace.id,
          includeDueInvoice: true,
          includeLastPayment: true,
        });
      }
    }
  }, [customerGroup, teamMember]);

  return response.isFetching ? (
    <LoadingSpinner size={'large'} />
  ) : !_.isEmpty(response.data?.customers) ? (
    <FlatList
      data={filteredCustomers}
      keyExtractor={(item) => `key-${item.phone}`}
      renderItem={({ item }) =>
        item.outStandingBalance !== 0 ? (
          <ItemCollectionList
            amount={item.outStandingBalance}
            dueDate={item.dueInvoice?.dueDate}
            lastPaidDate={item.lastPayment?.paymentDate}
            name={item.companyName}
            onPress={() => {
              dispatch(selectCustomerInfo(item));
              onPress();
            }}
          />
        ) : null
      }
    />
  ) : (
    <Text style={styles.text}>{Strings.NO_ROUTES}</Text>
  );
};

const styles = StyleSheet.create({
  text: {
    ...fontConfig.default.circularStdBold,
    fontSize: 24,
    color: colors.white.color,
  },
});
