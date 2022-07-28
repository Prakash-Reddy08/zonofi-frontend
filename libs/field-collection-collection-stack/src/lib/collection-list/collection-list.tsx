import { fontConfig, LoadingSpinner } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings, useAppSelector } from '@zonofi/helpers';
import {
  CustomerGroupResponse,
  CustomersEntity,
  getFilterText,
  getSelectedCustomerGroup,
  getTeamMember,
  selectCustomerInfo,
  store,
  useLazyGetCustomerGroupByIdQuery,
} from '@zonofi/store';
import _, { filter } from 'lodash';
import React from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { useDispatch } from 'react-redux';
import { ItemCollectionList } from '../item-collection-list/item-collection-list';

export interface CollectionListProps {
  onPress: () => void;
}

export const CollectionList: React.FC<CollectionListProps> = ({ onPress }) => {
  const [fetch, response] = useLazyGetCustomerGroupByIdQuery();
  const [fetchFilteredCustomers, filteredCustomersResponse] =
    useLazyGetCustomerGroupByIdQuery();
  const customerGroup = useAppSelector((state) =>
    getSelectedCustomerGroup(state)
  );

  const teamMember = getTeamMember(store.getState());
  const dispatch = useDispatch();
  const filterText = useAppSelector(getFilterText);

  React.useEffect(() => {
    if (customerGroup && teamMember) {
      fetch({
        customerGroupId: customerGroup.customerGroupId,
        teamMemberId: teamMember.teamInviteId,
        sellerWorkspaceId: teamMember.senderWorkspace.id,
        includeDueInvoice: true,
        includeLastPayment: true,
      });
    }
   
  }, [customerGroup, teamMember]);

  React.useEffect(() => {
    if (Boolean(filterText) && teamMember && filterText?.length > 2) {
      fetchFilteredCustomers({
        customerGroupId: customerGroup.customerGroupId,
        teamMemberId: teamMember.teamInviteId,
        sellerWorkspaceId: teamMember.senderWorkspace.id,
        includeDueInvoice: true,
        includeLastPayment: true,
        searchKey: filterText,
      });
    }
  }, [filterText]);

  return response.isFetching ? (
    <LoadingSpinner size={'large'} />
  ) : !_.isEmpty(response.data?.customers) ? (
    <FlatList
      data={
        filterText?.length > 2
          ? filteredCustomersResponse?.data?.customers
          : response?.data?.customers
      }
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
