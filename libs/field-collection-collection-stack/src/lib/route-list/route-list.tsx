import { fontConfig, LoadingSpinner } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings, useAppSelector } from '@zonofi/helpers';
import {
  getSelectedCustomerGroup,
  getTeamMember,
  selectCustomerGroup,
  useLazyGetCustomerRoutesQuery,
} from '@zonofi/store';
import _ from 'lodash';
import React from 'react';

import { FlatList, StyleSheet, Text } from 'react-native';
import { useDispatch } from 'react-redux';
import ItemRouteList from '../item-route-list/item-route-list';

/* eslint-disable-next-line */
export interface RouteListProps {
  onPress: () => void;
}

export const RouteList: React.FC<RouteListProps> = ({ onPress }) => {
  const selectedGroup = useAppSelector((state) =>
    getSelectedCustomerGroup(state)
  );
  const teamMember = useAppSelector((state) => getTeamMember(state));

  const [fetch, response] = useLazyGetCustomerRoutesQuery();
  const dispatch = useDispatch();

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

  return response.isFetching ? (
    <LoadingSpinner size={'large'} />
  ) : !_.isEmpty(response.data) ? (
    <FlatList
      data={response.data}
      extraData={selectedGroup}
      keyExtractor={(item) => `key-${item.customerGroupId}`}
      renderItem={({ item }) => (
        <ItemRouteList
          key={item.customerGroupId}
          onPress={() => {
            dispatch(selectCustomerGroup(item));
            onPress();
          }}
          isLoading={response.isFetching}
          id={item.customerGroupId}
          address={item.customerGroupName}
          selectedId={selectedGroup ? selectedGroup.customerGroupId : ''}
        />
      )}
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
