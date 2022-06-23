import {
  BottomNavigationStackNavProps,
  CollectionStackNavProps,
} from '../../../navigation';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import {
  CalendarCarousel,
  colors,
} from '@zonofi/field-collection-design-system';
import {
  CalendarCarouselObject,
  FIELD_COLLECTION_ROUTES,
} from '@zonofi/helpers';
import moment from 'moment';
import { Card } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { fontConfig } from '@zonofi/design-system';
import { useDispatch } from 'react-redux';
import { fieldCollectionLogOut } from '@zonofi/store';

export const CollectionScreen: React.FC<
  BottomNavigationStackNavProps<'CollectionScreen'>
> = ({ route, navigation }) => {
  const dispatch = useDispatch();
  return (
    <View
      style={{ flex: 1, backgroundColor: 'black', justifyContent: 'center' }}
    >
      <TouchableOpacity
        onPress={() => {
          dispatch(fieldCollectionLogOut())
          navigation.navigate(FIELD_COLLECTION_ROUTES.COLLECTIONSTACK, {
            screen: FIELD_COLLECTION_ROUTES.INVOICE_DETAILS_SCREEN,
          });
        }}
      >
        <Text style={{ color: 'white' }}>
          {FIELD_COLLECTION_ROUTES.COLLECTION_SCREEN}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
