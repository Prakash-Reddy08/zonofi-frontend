import React from 'react';
import { GoogleMap, MarkerF } from '@react-google-maps/api';
import { useGoogleMap } from '../hooks/useGoogleMap';
import { SHARED_SVGS } from '@zonofi/shared';
import { useActivityTab } from '../hooks/useActivityTab';
const containerStyle = {
  width: '98%',
};

const MapView = () => {
  const { latLngData, modifyLocation } = useActivityTab();
  const {
    markerPosition,
    isLoaded,
    mapOptions,
    ZotokLoacation,
    handleMarkerDragEnd,
    onLoad,
    onUnmount,
  } = useGoogleMap();

  return (
    <div className="sales-detail-screen-map-view">
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          zoom={5}
          center={ZotokLoacation}
          onLoad={onLoad}
          onUnmount={onUnmount}
          options={mapOptions}
        >
          {!modifyLocation ? (
            latLngData.map((location) => (
              <MarkerF position={location.latAndLng} icon={location.pinIcon} />
            ))
          ) : (
            <MarkerF
              position={markerPosition}
              draggable={true}
              onDragEnd={handleMarkerDragEnd}
              icon={SHARED_SVGS.ZotokPinPurple}
            />
          )}
        </GoogleMap>
      ) : (
        'MapView'
      )}
    </div>
  );
};

export default MapView;
