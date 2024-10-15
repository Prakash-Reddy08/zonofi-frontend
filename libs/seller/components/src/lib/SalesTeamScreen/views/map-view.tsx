import React from 'react';
import { GoogleMap, MarkerF } from '@react-google-maps/api';
import { SHARED_SVGS } from '@zonofi/shared';
import { UseActivityTabState, UseGoogleMapState } from '../hooks/modal';
const containerStyle = {
  width: '98%',
};

interface MapViewProps {
  activityData: UseActivityTabState;
  mapData: UseGoogleMapState;
}

const MapView = (props: MapViewProps) => {
  const { activityData, mapData } = props;
  const { latLngData, modifyLocation } = activityData;
  const {
    markerPosition,
    isLoaded,
    mapOptions,
    ZotokLoacation,
    handleMarkerDragEnd,
    onLoad,
    onDragEnd,
    onUnmount,
  } = mapData;

  return (
    <div className="sales-detail-screen-map-view">
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          zoom={5}
          center={ZotokLoacation}
          onLoad={onLoad as (mapInstance: google.maps.Map) => void}
          onUnmount={onUnmount}
          options={mapOptions}
          onDragEnd={onDragEnd}
          onCenterChanged={handleMarkerDragEnd}
        >
          {!modifyLocation ? (
            latLngData.map((location) => (
              <MarkerF position={location.latAndLng} icon={location.pinIcon} />
            ))
          ) : (
            <MarkerF
              position={markerPosition}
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
