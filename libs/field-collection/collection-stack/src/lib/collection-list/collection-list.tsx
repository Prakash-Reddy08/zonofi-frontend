import { fontConfig, LoadingSpinner } from '@zonofi/zono-money-design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings, useAppSelector } from '@zonofi/zono-money-helpers';
import {
  CustomersEntity,
  filterList,
  getFilterText,
  getSelectedCustomerGroup,
  getTeamMember,
  selectCustomerInfo,
  store,
  useGetCustomerGroupByIdMutation,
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
  const [fetch, response] = useGetCustomerGroupByIdMutation();
  const customerGroup = useAppSelector(getSelectedCustomerGroup);
  const [page, setPage] = useState(1);
  const [list, setList] = useState<CustomersEntity[]>([]);
  const [fetchData, setFetchData] = useState(true);
  const teamMember = getTeamMember(store.getState());
  const dispatch = useDispatch();
  const filterText = useAppSelector(getFilterText);
  console.warn(list, 'list modified');
  //TIme being -FIX
  React.useEffect(() => {
    dispatch(filterList(''));
  }, []);

  React.useEffect(() => {
    if (fetchData) {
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
          searchKey: filterText,
          status: 'D',
        });
      }
    }
  }, [customerGroup, teamMember, fetchData, filterText]);

  const canViewList = () => {
    return !_.isEmpty(list);
  };

  React.useEffect(() => {
    if (response?.isSuccess) {
      if (!_.isEmpty(response?.data?.customers)) {
        setList([...list, ...(response?.data?.customers ?? [])]);
      } else setFetchData(false);
    }
  }, [response]);

  console.log(page, 'page');
  const onListEnd = () => {
    if (fetchData) {
      setPage(page + 1);
    }
  };

  return response?.isLoading && page === 1 ? (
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
        data={response.data?.customers}
        keyExtractor={(item) => `key-${item.phone}`}
        nestedScrollEnabled={true}
        scrollEnabled={true}
        onEndReached={onListEnd}
        extraData={response.data?.customers}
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
