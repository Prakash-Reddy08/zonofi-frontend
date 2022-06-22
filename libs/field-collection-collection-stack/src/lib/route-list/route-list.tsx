import { Button, ButtonVariants, colors } from '@zonofi/design-system';
import { RoutesListItem, Strings } from '@zonofi/helpers';
import React, { useState } from 'react';

import { View, Text, FlatList } from 'react-native';
import ItemRouteList from '../item-route-list/item-route-list';

/* eslint-disable-next-line */
export interface RouteListProps {
  routesList: RoutesListItem[];
}

export const RouteList: React.FC<RouteListProps> = ({ routesList }) => {
  const [route, setRoute] = useState({
    status: false,
    selectedRoute: '',
  });

  return (
    <>
      <FlatList
        data={routesList}
        keyExtractor={(item, index) => `key-${item?.address}`}
        renderItem={({ item }) => (
          <ItemRouteList
            address={item.address}
            setRoute={setRoute}
            route={route}
          />
        )}
      />
      <View>
        <Button
          text={
            Strings.CONTINUE[0].toLocaleUpperCase() +
            Strings.CONTINUE.slice(1).toLocaleLowerCase()
          }
          variant={ButtonVariants.gradient_filled_action}
          gradientColors={
            route.status
              ? [
                  colors.teritiaryButtonBackgroundColor.firstcolor,
                  colors.teritiaryButtonBackgroundColor.secondcolor,
                ]
              : [
                  colors.blackLinearGradient.firstcolor,
                  colors.blackLinearGradient.secondcolor,
                ]
          }
          onPress={() => console.log('click')}
        />
      </View>
    </>
  );
};

export default RouteList;
