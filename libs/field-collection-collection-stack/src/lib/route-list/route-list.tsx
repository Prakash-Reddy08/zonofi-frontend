import { fontConfig, LoadingSpinner } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings, useAppSelector } from '@zonofi/helpers';
import {
  CustomerRoutesResponse,
  getFilterText,
  getSelectedCustomerGroup,
  getTeamMember,
  selectCustomerGroup,
  useLazyGetCustomerRoutesQuery,
} from '@zonofi/store';
import _ from 'lodash';
import React from 'react';

import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useDispatch } from 'react-redux';
import ItemRouteList from '../item-route-list/item-route-list';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface RouteListProps {
  isBottomSheet?: boolean;
  navigate: () => void;
}

export const RouteList: React.FC<RouteListProps> = ({ navigate }) => {
  const selectedGroup = useAppSelector(getSelectedCustomerGroup);
  const teamMember = useAppSelector(getTeamMember);
  const filterText = useAppSelector(getFilterText);
  const [list, setList] = React.useState<{
    list: CustomerRoutesResponse[];
    filterList: CustomerRoutesResponse[];
  }>({
    list: [],
    filterList: [],
  });

  const [fetch, response] = useLazyGetCustomerRoutesQuery();
  const dispatch = useDispatch();

  React.useEffect(() => {
    if (Boolean(filterText)) {
      const temp = [...list.list];
      const filtered = temp.filter((item) =>
        item.customerGroupName.startsWith(filterText)
      );
      setList({ ...list, filterList: filtered });
    } else {
      setList({ ...list, filterList: list.list });
    }
  }, [filterText]);

  React.useEffect(() => {
    if (teamMember) {
      if (teamMember.teamInviteId && teamMember.senderWorkspace.id) {
        fetch({
          inviteId: teamMember.teamInviteId,
          workspaceId: teamMember.senderWorkspace.id,
        });
      }
    }
  }, [teamMember]);

  React.useEffect(() => {
    if (response.isSuccess) {
      if (!_.isUndefined(response.data)) {
        const data: CustomerRoutesResponse[] = response.data.map((val) => {
          return {
            customerGroupId: val.customerGroupId,
            customerGroupName: val.customerGroupName.toLowerCase(),
          };
        });
        setList({
          list: data,
          filterList: data,
        });
      }
    }
  }, [response.data]);

  const defaultAllRoutesData = {
    customerGroupId: 'all',
    customerGroupName: Strings?.ALL_ROUTES,
  };

  const clearSelectedRoute = (redirect?: boolean) => {
    dispatch(
      selectCustomerGroup({
        customerGroupId: '',
        customerGroupName: '',
      })
    );
    redirect && navigate();
  };

  return response.isLoading ? (
    <LoadingSpinner size={'large'} />
  ) : !_.isEmpty(response.data) ? (
    <FlatList
      data={
        !_.isEmpty(list?.list)
          ? [defaultAllRoutesData, ...list.filterList]
          : list?.filterList
      }
      extraData={selectedGroup}
      removeClippedSubviews={true}
      keyExtractor={(item) => `key-${item.customerGroupId}`}
      renderItem={({ item }) => (
        <ItemRouteList
          key={item.customerGroupId}
          onPress={() => {
            item?.customerGroupId === 'all'
              ? clearSelectedRoute(true)
              : selectedGroup?.customerGroupId !== item.customerGroupId
                ? dispatch(selectCustomerGroup(item))
                : clearSelectedRoute();
          }}
          isLoading={response.isFetching}
          id={item.customerGroupId}
          address={_.startCase(_.camelCase(item.customerGroupName))}
          selectedId={selectedGroup?.customerGroupId}
          isDefaultRoute={item?.customerGroupId === 'all'}
        />
      )}
    />
  ) : (
    <View style={styles.view}>
      <Text style={styles.text}>{Strings.NO_ROUTES}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  text: {
    ...fontConfig.default.circularStdBold,
    fontSize: 20,
    color: colors.white.color,
  },
  view: {
    backgroundColor: colors.charlestonGrey.color,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: wp(5),
    paddingVertical: hp(5),
  },
});
