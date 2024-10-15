import React, { useContext } from 'react';
import { GoogleMap, MarkerF } from '@react-google-maps/api';
import { useGoogleMap } from '../hooks/useGoogleMap';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { useActivityTab } from '../hooks/useActivityTab';
import { getLocationName } from '../helper';
const containerStyle = {
  width: '98%',
  height: '80vh',
};

const MapView = () => {
  const { theme } = useContext(ThemeContext);
  const { latLngData } = useActivityTab();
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
          {latLngData.map((location) => (
            <MarkerF
              position={location.latAndLng}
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
