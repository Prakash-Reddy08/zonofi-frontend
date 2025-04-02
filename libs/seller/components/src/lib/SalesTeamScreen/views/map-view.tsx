import React, { useState, useCallback } from 'react';
import { GoogleMap, MarkerF, InfoWindowF } from '@react-google-maps/api';
import { SHARED_SVGS } from '@zonofi/shared';
import { UseActivityTabState, UseGoogleMapState } from '../hooks/modal';
import { isEmpty } from 'lodash';
import { GetString } from '@zonofi/zo-components';

const containerStyle = {
  width: '98%',
};

interface MapViewProps {
  activityData: UseActivityTabState;
  mapData: UseGoogleMapState;
  setVisitId?: React.Dispatch<React.SetStateAction<string>>;
}

export const MapView = ({
  activityData: { latLngData, modifyLocation },
  mapData: {
    isLoaded,
    mapOptions,
    ZotokLocation,
    movePin,
    onLoad,
    onDragEnd,
    onUnmount,
  },
  setVisitId,
}: MapViewProps) => {
  const [activeMarker, setActiveMarker] = useState<number | null>(null);

  const handleMarkerMouseOver = useCallback((index: number) => {
    setActiveMarker(index);
  }, []);

  const handleMarkerMouseOut = useCallback(() => {
    setActiveMarker(null);
  }, []);

  const handleMarkerClick = useCallback(
    (index: number) => {
      setVisitId?.(latLngData[index]?.id);
    },
    [latLngData]
  );

  return (
    <div className="sales-detail-screen-map-view">
      {isLoaded ? (
        <GoogleMap
          mapContainerStyle={containerStyle}
          zoom={5}
          center={latLngData[0]?.latAndLng ?? ZotokLocation}
          onLoad={onLoad as (mapInstance: google.maps.Map) => void}
          onUnmount={onUnmount}
          options={mapOptions}
          onDragEnd={() => !isEmpty(modifyLocation) && onDragEnd()}
        >
          <React.Fragment>
            {!modifyLocation ? (
              latLngData?.map((location, index) => (
                <React.Fragment key={index}>
                  <MarkerF
                    position={location.latAndLng}
                    icon={location.pinIcon}
                    onMouseOver={() => handleMarkerMouseOver(index)}
                    onMouseOut={handleMarkerMouseOut}
                    onClick={() => handleMarkerClick(index)}
                  />
                  {activeMarker === index && (
                    <InfoWindowF
                      options={{
                        pixelOffset: new window.google.maps.Size(0, -40),
                      }}
                      position={{
                        lat: location.latAndLng.lat,
                        lng: location.latAndLng.lng,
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
              <img
                alt="abcd"
                src={SHARED_SVGS.ZotokPinPurple}
                style={{ position: 'absolute', top: '50%', left: '50%' }}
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
