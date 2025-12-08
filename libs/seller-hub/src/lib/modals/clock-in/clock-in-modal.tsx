import { useMemo } from 'react';
import Box from '@mui/material/Box';
import SwipeableDrawer from '@mui/material/SwipeableDrawer';
import { GoogleMap, MarkerF } from '@react-google-maps/api';
import { SVGS } from '../../assets';
import moment from 'moment';
import { CommonButton } from '../../components';
import { TouchableOpacity } from '../../common';
import { useClockInLogic } from '../../hooks';
import { ClockInSkeleton } from './clock-in-skeleton';
import './clock-in-modal.scss';
import { dispatch, updateIsFromCheckIn } from '@zonofi/zono-money-store';

interface ClockInModalProps {
  open: boolean;
  onClose: () => void;
}

export const ClockInModal: React.FC<ClockInModalProps> = ({
  open,
  onClose,
}) => {
  const {
    isOnline,
    clockInInfo,
    currentLocation,
    isMapLoaded,
    onClockInOutPress,
    buttonLoading,
    isFromCheckIn,
  } = useClockInLogic({ open, onClose });

  const infoItems = useMemo(
    () => [
      {
        key: 'location',
        title: 'Location',
        icon: SVGS.ZotokLoc,
        isBold: false,
        lines: [
          currentLocation?.address || '',
          `Lat&Lon: ${currentLocation?.lat}, ${currentLocation?.lng}`,
        ],
      },
      {
        key: 'datetime',
        title: 'Date & Time',
        icon: SVGS.CalendarSchedule,
        isBold: true,
        lines: [moment().format('dddd, DD MMM YYYY - hh : mm : ss A')],
      },
    ],
    [currentLocation]
  );

  return (
    <SwipeableDrawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      onOpen={() => {}}
      disableSwipeToOpen
      PaperProps={{ className: 'clockin-modal__drawer' }}
    >
      <Box className="clockin-modal__container">
        {isOnline ? (
          isFromCheckIn ? (
            <>
              <div className="clock-in__pending">
                <img src={SVGS.NoClockInIcon} width={135} height={135} />

                <div className="clock-in__required-message">
                  <span className="clock-in__required-message__heading font-semibold">
                    {'Clock In Required'}
                  </span>
                  <br />
                  <span className="clock-in__required-message__sub-heading font-regular">
                    {
                      'You need to clock in before performing any other actions.'
                    }
                  </span>
                </div>
              </div>

              <CommonButton
                text={'Clock In'}
                onPress={() => dispatch(updateIsFromCheckIn(false))}
                buttonStyle={'clockin-modal__confirm-btn'}
              />
            </>
          ) : (
            <>
              <div className="clockin-modal__header font-semibold">
                {clockInInfo?.tripId ? 'Confirm Clock Out' : 'Clock In'}
              </div>

              {!isMapLoaded || !currentLocation ? (
                <ClockInSkeleton />
              ) : (
                <>
                  {/* MAP SECTION */}
                  <div className="clockin-modal__map">
                    <GoogleMap
                      mapContainerStyle={{ width: '100%', height: '100%' }}
                      zoom={15}
                      center={{
                        lat: Number(currentLocation.lat),
                        lng: Number(currentLocation.lng),
                      }}
                      options={{
                        streetViewControl: false,
                        mapTypeControl: false,
                        fullscreenControl: false,
                        zoomControl: false,
                      }}
                    >
                      <MarkerF
                        position={{
                          lat: Number(currentLocation.lat),
                          lng: Number(currentLocation.lng),
                        }}
                        icon={{
                          url: SVGS.ZotokLoc,
                          scaledSize: new window.google.maps.Size(40, 40),
                        }}
                      />
                    </GoogleMap>
                  </div>

                  {/* INFO SECTIONS */}
                  {infoItems.map((item) => (
                    <div key={item.key} className="clockin-modal__info">
                      <div className="clockin-modal__info-title font-semibold">
                        {item.title}
                      </div>

                      <div className="clockin-modal__info-row">
                        <img
                          src={item.icon}
                          className="clockin-modal__info-icon"
                        />

                        <div className="clockin-modal__info-lines">
                          {item.lines.map((line, index) => (
                            <span
                              key={index}
                              className={`clockin-modal__info-text ${
                                item.isBold ? 'font-semibold' : 'font-regular'
                              }`}
                            >
                              {line}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}

              {/* ACTIONS */}
              <CommonButton
                text={`Yes, ${clockInInfo?.tripId ? 'Clock Out' : 'Clock In'}`}
                onPress={onClockInOutPress}
                buttonStyle={'clockin-modal__confirm-btn'}
                loading={buttonLoading}
                disabled={!isMapLoaded || !currentLocation}
                spinnerColor={'white'}
                spinnerStyle="clockin-modal__btn-spinner"
              />

              <TouchableOpacity
                onPress={onClose}
                className="clockin-modal__cancel-btn"
              >
                <div className="clockin-modal__cancel-text font-semibold">
                  {'Cancel'}
                </div>
              </TouchableOpacity>
            </>
          )
        ) : (
          <div className="clockIn-no-internet">
            <img src={SVGS.NoInternet} className="clockIn-no-internet__image" />
            <div className="clockIn-no-internet__content">
              <span className="clockIn-no-internet__content-title font-semibold">
                {'No Internet'}
              </span>
              <span className="clockIn-no-internet__content-sub-title font-regular">
                {`In order to ${isFromCheckIn ? 'Check-in' : clockInInfo?.tripId ? 'Clock out' : 'Clock in'} you need to be connected`}
                <br />
                {`to an active internet connection.`}
              </span>
            </div>
          </div>
        )}
      </Box>
    </SwipeableDrawer>
  );
};
