import { fontConfig, LoadingSpinner } from '@zonofi/design-system';
import { colors } from '@zonofi/field-collection-design-system';
import { Strings, useAppSelector } from '@zonofi/helpers';
import { BottomSheetFlatList } from '@gorhom/bottom-sheet';
import {
  CustomerRoutesResponse,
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
  onPress: () => void;
  isBottomSheet?: boolean;
  query?:string;
}

export const RouteList: React.FC<RouteListProps> = ({
  onPress,
  isBottomSheet = false,
  query,
}) => {
  const selectedGroup = useAppSelector((state) =>
    getSelectedCustomerGroup(state)
  );
  const teamMember = useAppSelector((state) => getTeamMember(state));

  const [fetch, response] = useLazyGetCustomerRoutesQuery();
  const dispatch = useDispatch();
  const filteredCustomers = !_.isUndefined(query) ? response?.data?.filter((x) =>x.customerGroupName.toLowerCase().includes(query.trim().toLowerCase())):response.data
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
// console.warn(query);

  return response.isLoading ? (
    <LoadingSpinner size={'large'} />
  ) : !_.isEmpty(response.data) ? (
    isBottomSheet ? (
      <BottomSheetFlatList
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
      <FlatList
        data={filteredCustomers}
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
    )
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
