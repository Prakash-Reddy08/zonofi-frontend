import React from 'react';
import {View, TouchableOpacity, Dimensions, StyleSheet} from 'react-native';
import MapView, {Marker} from 'react-native-maps';
import {useTheme} from 'react-native-paper';
// import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import {MaterialIcons} from '@expo/vector-icons';

import {isWeb} from '../../Common/Utils/config';

import {mapStyle} from './MapStyle';

const isWebPlatform = isWeb();

const mapHeightMobile = Dimensions.get('screen').height / 1.5;
const mapheight = isWebPlatform ? '100%' : mapHeightMobile;

const LocationMapView = React.memo(
  props => {
    const {
      onRegionChange,
      userLatitude,
      userLongitude,
      onHandleCurrentLocation,
    } = props;
    const theme = useTheme();
    const {colors} = theme;
    return (
      <View
        style={{
          flex: 1,
        }}>
        <TouchableOpacity
          onPress={onHandleCurrentLocation}
          style={[styles.locationView, {backgroundColor: colors.bgDark2}]}>
          <MaterialIcons
            name="my-location"
            style={{
              color: colors.white,
              fontSize: 35,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          />
        </TouchableOpacity>
        <MapView
          onRegionChangeComplete={onRegionChange}
          // provider={PROVIDER_GOOGLE}
          style={{height: mapheight}}
          customMapStyle={mapStyle}
          region={{
            latitude: userLatitude,
            longitude: userLongitude,
            latitudeDelta: 0.015,
            longitudeDelta: 0.0121,
          }}
          scrollEnabled={true}>
          <MapView.Marker
            coordinate={{
              latitude: userLatitude,
              longitude: userLongitude,
            }}
            image={require('../../Assets/marker.png')}
          />
        </MapView>
      </View>
    );
  },
  (prevProps, nextProps) => {
    console.log(prevProps);
    let shallNotRender =
      prevProps.userLatitude === nextProps.userLatitude &&
      prevProps.userLongitude === nextProps.userLongitude;
    return shallNotRender;
  },
);

const styles = StyleSheet.create({
  locationView: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
    bottom: isWebPlatform ? 20 : 300,
    right: 10,
    zIndex: 999,
    overflow: 'hidden',
  },
});

export default LocationMapView;
