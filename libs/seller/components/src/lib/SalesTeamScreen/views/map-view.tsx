import React, { useState, useCallback } from 'react';
import { GoogleMap, MarkerF, InfoWindowF } from '@react-google-maps/api';
import { SHARED_SVGS } from '@zonofi/shared';
import { UseActivityTabState, UseGoogleMapState } from '../hooks/modal';
import { isEmpty } from 'lodash';
import { GetString } from '@zonofi/ui-components';

const containerStyle = {
  width: '98%',
};

interface MapViewProps {
  activityData: UseActivityTabState;
  mapData: UseGoogleMapState;
}

export const MapView = ({
  activityData: { latLngData, modifyLocation },
  mapData: {
    markerPosition,
    isLoaded,
    mapOptions,
    ZotokLocation,
    movePin,
    handleMarkerDragEnd,
    onLoad,
    onDragEnd,
    onUnmount,
  },
}: MapViewProps) => {
  const [activeMarker, setActiveMarker] = useState<number | null>(null);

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
          center={ZotokLocation}
          onLoad={onLoad as (mapInstance: google.maps.Map) => void}
          onUnmount={onUnmount}
          options={mapOptions}
          onDragEnd={() => onDragEnd()}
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
                    <InfoWindowF
                      options={{
                        pixelOffset: new window.google.maps.Size(20, 0),
                      }}
                      position={{
                        lat: location.latAndLng.lat + 0.0015,
                        lng: location.latAndLng.lng - 0.001,
                      }}
                    >
                      <div className="tool-tip-info">
                        <div className="tool-tip-info-item">
                          <GetString
                            text={'Customer Name'}
                            fontSize="12px"
                            fontStyle="semibold"
                            style={{ whiteSpace: 'nowrap' }}
                          />
                          :{' '}
                          <GetString
                            text={location.name}
                            fontSize="12px"
                            style={{ whiteSpace: 'nowrap' }}
                          />
                        </div>
                        <div className="tool-tip-info-item">
                          <GetString
                            text={'Visited Date & Time'}
                            fontSize="12px"
                            fontStyle="semibold"
                            style={{ whiteSpace: 'nowrap' }}
                          />
                          :{' '}
                          <GetString
                            text={`${location.date} ${location.time}`}
                            fontSize="12px"
                            style={{ whiteSpace: 'nowrap' }}
                          />
                        </div>
                        <div className="tool-tip-info-item">
                          <GetString
                            text={'Lat & Lon'}
                            fontSize="12px"
                            fontStyle="semibold"
                            style={{ whiteSpace: 'nowrap' }}
                          />
                          :{' '}
                          <GetString
                            text={` ${location.latAndLng.lat}, ${location.latAndLng.lng}`}
                            fontSize="12px"
                            style={{ whiteSpace: 'nowrap' }}
                          />
                        </div>
                      </div>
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
