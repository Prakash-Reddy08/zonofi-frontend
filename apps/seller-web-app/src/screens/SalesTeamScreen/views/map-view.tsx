import React, { useContext } from 'react';
import { GoogleMap, MarkerF } from '@react-google-maps/api';
import { useGoogleMap } from '../hooks/useGoogleMap';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
const containerStyle = {
  width: '98%',
  height: '80vh',
};

const MapView = () => {
  const { theme } = useContext(ThemeContext);
  const { locations, ZotokLoacation, isLoaded, mapOptions, onLoad, onUnmount } =
    useGoogleMap();

  return (
    <div className="sales-detail-screen-map-view">
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={ZotokLoacation}
          zoom={5}
          onLoad={onLoad}
          onUnmount={onUnmount}
          options={mapOptions}
        >
          {locations.map((location) => (
            <MarkerF
              position={location.latAndLong}
              label={{
                text: location.locationName,
                ...theme.fontConfig.semiBold,
              }}
            />
          ))}
        </GoogleMap>
      ) : (
        'MapView'
      )}
    </div>
  );
};

export default React.memo(MapView);
