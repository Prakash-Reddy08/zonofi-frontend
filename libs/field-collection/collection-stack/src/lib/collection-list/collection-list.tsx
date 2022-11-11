import { fontConfig, LoadingSpinner } from '@zonofi/zono-money-design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import {
  filterList,
  getFilterText,
  getSelectedCustomerGroup,
  getTeamMember,
  selectCustomerInfo,
  store,
  useLazyGetCustomerGroupByIdQuery,
  useAppSelector,
} from '@zonofi/zono-money-store';
import _ from 'lodash';
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';
import { useDispatch } from 'react-redux';
import { ItemCollectionList } from '../item-collection-list/item-collection-list';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

export interface CollectionListProps {
  onPress: () => void;
}

export const CollectionList: React.FC<CollectionListProps> = ({ onPress }) => {
  const [fetch, response] = useLazyGetCustomerGroupByIdQuery();
  const [fetchFilteredCustomers, filteredCustomersResponse] =
    useLazyGetCustomerGroupByIdQuery();
  const customerGroup = useAppSelector(getSelectedCustomerGroup);

  const teamMember = getTeamMember(store.getState());
  const dispatch = useDispatch();
  const filterText = useAppSelector(getFilterText);

  //TIme being -FIX
  React.useEffect(() => {
    dispatch(filterList(''));
  }, []);

  React.useEffect(() => {
    if (customerGroup && teamMember) {
      fetch({
        customerGroupId: _.isEmpty(customerGroup?.customerGroupId)
          ? undefined
          : customerGroup?.customerGroupId,
        teamMemberId: teamMember.teamInviteId,
        sellerWorkspaceId: teamMember.senderWorkspace.id,
        includeDueInvoice: true,
        includeLastPayment: true,
        includeLastPaidInvoice: true,
        includeOverDue: true,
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
        includeLastPaidInvoice: true,
        includeOverDue: true,
      });
    }
  }, [filterText]);

  const canViewList = () => {
    if (filterText?.length > 2) {
      return !_.isEmpty(
        filteredCustomersResponse?.data?.customers?.filter(
          (x) => x.outStandingBalance != 0
        )
      );
    } else
      return !_.isEmpty(
        response.data?.customers?.filter((x) => x.outStandingBalance != 0)
      );
  };

  console.log(response, 'responseresponseresponse');

  return response.isFetching ? (
    <LoadingSpinner size={'large'} />
  ) : canViewList() ? (
    <>
      <Text style={styles.addressText}>
        {_.isEmpty(customerGroup.customerGroupId)
          ? Strings.ALL_CUSTOMERS
          : Strings.LIST_OF_CUSTOMERS.replace(
              'X',
              customerGroup.customerGroupName
            )}
      </Text>
      <FlatList
        data={
          filterText?.length > 2
            ? filteredCustomersResponse?.data?.customers?.filter(
                (x) => x.outStandingBalance != 0
              )
            : response.data?.customers?.filter((x) => x.outStandingBalance != 0)
        }
        keyExtractor={(item) => `key-${item.phone}`}
        renderItem={({ item }) => (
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
        )}
      />
    </>
  ) : (
    <Text style={styles.text}>{Strings.NO_CUSTOMERS}</Text>
  );
};

const styles = StyleSheet.create({
  text: {
    ...fontConfig.default.circularStdBold,
    fontSize: 24,
    color: colors.white.color,
  },
  addressText: {
    ...fontConfig.default.circularStdRegular,
    color: colors.white.color,
    fontSize: 14,
    marginVertical: hp(2),
  },
});
