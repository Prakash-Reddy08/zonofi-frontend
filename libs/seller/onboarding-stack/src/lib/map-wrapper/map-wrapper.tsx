import React from 'react';
import { GoogleMap, Marker, useLoadScript } from '@react-google-maps/api';
import { LoadingSpinner, getConfigValue } from '@zonofi/shared';
import { Z_SVGS } from '@zonofi/seller-design-system';
import { Text, View } from 'react-native';
import { MapWrapperTooltip } from '../map-wrapper-tooltip/map-wrapper-tooltip';

export const MapWrapper: React.FC = () => {
  const apiKey = getConfigValue('GOOGLE_API_KEY');
  const hasMarkerBeenDragged = React.useRef(false);
  const [markerCoordinates, setMarkerCoordinates] =
    React.useState<google.maps.LatLngLiteral>({
      lat: 37.772,
      lng: -122.214,
    });
  const [address, setAddress] = React.useState('');
  const [tooltipVisible, setTooltipVisible] = React.useState(true);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: apiKey ? apiKey : '',
  });

  const resolveAddressFromLatLng = (lat: number, lng: number) => {
    const geocoder = new google.maps.Geocoder();
    if (lat && lng) {
      const coordinates = new google.maps.LatLng(lat, lng);
      geocoder.geocode({ location: coordinates }, (results, status) => {
        if (status === 'OK' && results && results.length > 0) {
          setAddress(results[0].formatted_address);
        }
      });
    }
  };

  const handleMarkerDrag = (event: google.maps.MapMouseEvent) => {
    if (!hasMarkerBeenDragged.current) {
      setTimeout(() => {
        setTooltipVisible(false);
      }, 400);
      hasMarkerBeenDragged.current = true;
    }

    const latLng = event.latLng;
    if (latLng) {
      const lat = latLng.lat();
      const lng = latLng.lng();
      setMarkerCoordinates({ lat, lng });
      resolveAddressFromLatLng(lat, lng);
    }
  };

  const resolveLatLngFromAddress = async () => {
    try {
      const geocoder = new google.maps.Geocoder();
      const results = await new Promise<google.maps.GeocoderResult[] | null>(
        (resolve, reject) => {
          geocoder.geocode({ address }, (results, status) => {
            if (status === google.maps.GeocoderStatus.OK) {
              resolve(results);
            } else {
              reject(status);
            }
          });
        }
      );

      if (results && results.length > 0) {
        const { lat, lng } = results[0].geometry.location;
        setMarkerCoordinates({ lat: lat(), lng: lng() });
      } else {
        console.log('No results found');
      }
    } catch (error) {
      console.log('Geocoding error:', error);
    }
  };

  return isLoaded ? (
    <View style={{ flex: 1 }}>
      <GoogleMap
        mapContainerStyle={{
          flex: 1,
          // height: '50vh',
          // width: '50%',
        }}
        center={markerCoordinates}
        zoom={15}
        onClick={resolveLatLngFromAddress}
      >
        <Marker
          position={markerCoordinates}
          animation={google.maps.Animation.DROP}
          draggable={true}
          onDragEnd={handleMarkerDrag}
          icon={{
            url: Z_SVGS.LocationMarker,
            scaledSize: new google.maps.Size(100, 100),
          }}
        />
        {tooltipVisible && (
          <MapWrapperTooltip
            markerCoordinates={markerCoordinates}
            tooltipVisible={tooltipVisible}
          />
        )}
      </GoogleMap>
      <Text style={{ fontSize: 40 }}>{address}</Text>
    </View>
  ) : (
    <LoadingSpinner />
  );
};

export default MapWrapper;
