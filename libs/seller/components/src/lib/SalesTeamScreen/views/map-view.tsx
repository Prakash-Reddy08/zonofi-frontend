import React, { useState, useCallback } from 'react';
import { GoogleMap, MarkerF, InfoWindowF } from '@react-google-maps/api';
import { SHARED_SVGS } from '@zonofi/shared';
import { UseActivityTabState, UseGoogleMapState } from '../hooks/modal';

const containerStyle = {
  width: '98%',
};

interface MapViewProps {
  activityData: UseActivityTabState;
  mapData: UseGoogleMapState;
}

export const MapView = (props: MapViewProps) => {
  const { activityData, mapData } = props;
  const { latLngData, modifyLocation } = activityData;
  const [activeMarker, setActiveMarker] = useState<number | null>(null);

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

  const handleMarkerMouseOver = useCallback((index: number) => {
    setActiveMarker(index);
  }, []);

  const handleMarkerMouseOut = useCallback(() => {
    setActiveMarker(null);
  }, []);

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
          <React.Fragment>
            {!modifyLocation ? (
              latLngData.map((location, index) => (
                <React.Fragment key={index}>
                  <MarkerF
                    position={location.latAndLng}
                    icon={location.pinIcon}
                    onMouseOver={() => handleMarkerMouseOver(index)}
                    onMouseOut={handleMarkerMouseOut}
                  />
                  {activeMarker === index && (
                    <InfoWindowF position={location.latAndLng}>
                      <div>{location.name}</div>
                    </InfoWindowF>
                  )}
                </React.Fragment>
              ))
            ) : (
              <MarkerF
                position={markerPosition}
                icon={SHARED_SVGS.ZotokPinPurple}
              />
            )}
            <span></span>
          </React.Fragment>
        </GoogleMap>
      ) : (
        'MapView'
      )}
    </div>
  );
};

export default React.memo(MapView);

