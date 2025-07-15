import React, { useEffect, useRef, useState } from 'react';
import { Avatar, SHARED_SVGS, globalStyles } from '@zonofi/shared';
import { Button, Radio } from '@mui/material';
import { getFormattedAmount, VisitLocationStatus } from '@zonofi/common';
import { DualButton, GetString, MultiSelect } from '@zonofi/zo-components';
import { VisitResponse } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { UseActivityTabState, UseGoogleMapState } from './modal';
import moment from 'moment';
import { useGoogleAddress } from './hooks/useGoogleAddress';
import _ from 'lodash';

interface VisitedCarsProps {
  visits: VisitResponse;
  activityData: UseActivityTabState;
  mapData: UseGoogleMapState;
}

const VisitedCard = (props: VisitedCarsProps) => {
  const { visits, activityData, mapData } = props;
  const [location, setLocation] = useState<string | null>(null);
  const locationFetched = useRef(false);
  const {
    modifyLocation,
    updateCustomer,
    updatedLatLng,
    setUpdateCustomer,
    setSelectedId,
    setModifyLocation,
    updateLoaction,
    setUpdatedLatLng,
  } = activityData;
  const { geoAddressOption, setMovePin } = mapData;
  const { getLocation } = useGoogleAddress();
  const getString = (data: { text: string; color: string }) => {
    return (
      <GetString
        text={data?.text}
        fontSize="12px"
        fontColor={data?.color || '#2ABB7F'}
      />
    );
  };

  const getLocationStatus = () => {
    switch (visits?.locationStatus) {
      case VisitLocationStatus.UNAVAILABLE:
        return {
          icon: <SHARED_SVGS.OutlineWarning color="#8C3CFF" />,
          btnText: 'Modify Location',
          onButtonClick: (id: string) => {
            setModifyLocation(id);
            setUpdateCustomer(id);
          },
          // btnText: 'Save Location',
          // onButtonClick: () => {},
          message: getString({
            text: 'New location detected.',
            color: '#8C3CFF',
          }),
        };
      case VisitLocationStatus.INCORRECT:
        return {
          icon: <SHARED_SVGS.OutlineWarning color="#DD360C" />,
          // btnText: 'Modify Location',
          // onButtonClick: (id: string) => {
          //   setModifyLocation(id);
          // },
          message: getString({
            text: 'Check-out detected at incorrectlocation.',
            color: '#DD360C',
          }),
        };
      default:
        return {
          icon: <SHARED_SVGS.ApprovalIcon color="#2ABB7F" />,
          message: getString({
            text: 'Correct Location.',
            color: '#2ABB7F',
          }),
        };
    }
  };

  useEffect(() => {
    const fetchLocation = async () => {
      if (visits?.lat && visits?.lng && !locationFetched.current) {
        locationFetched.current = true;
        const loc = await getLocation(Number(visits?.lat), Number(visits?.lng));
        setLocation(loc);
      }
    };

    fetchLocation();
  }, [visits?.lat, visits?.lng]);
  return (
    <>
      <div className="visited-card">
        <div className="visited-card-user-avatar">
          <Avatar
            size={32}
            cfa={true}
            title={visits?.customerDetails?.name || 'NA'}
          />
          <div className="visited-card-user-info">
            <GetString
              text={visits?.customerDetails?.name ?? ''}
              onClick={() => {
                setSelectedId(visits?.customerDetails?.id ?? '');
              }}
              fontSize="14px"
              fontColor="#32A7E8"
              fontStyle="semibold"
              style={{
                textTransform: 'capitalize',
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
            />
            {!isEmpty(visits?.customerDetails?.phone) && (
              <GetString
                text={`+91 ${visits?.customerDetails?.phone?.slice(3)}`}
                fontSize="12px"
                fontColor="#758195"
              />
            )}
            <GetString
              fontColor="#758195"
              fontSize="12px"
              text={`Address: ${
                !isEmpty(visits?.customerDetails?.physicalAddress?.address1)
                  ? visits?.customerDetails?.physicalAddress?.address1
                  : 'NA'
              }`}
            />
            <GetString
              text={`Lat & Long: ${
                !isEmpty(visits?.customerDetails?.location)
                  ? `${visits?.customerDetails?.location}`
                  : 'NA'
              }`}
              fontSize="12px"
              fontColor="#758195"
            />
          </div>
        </div>
        <div style={{ border: '1px solid #EEEFF2', margin: '0 -16px' }} />
        {visits?.activities?.orders?.map((order) => (
          <>
            <div className="visited-card-user-avatar">
              <img alt="order-add" src={SHARED_SVGS.OrderPlaced} />
              <div className="visited-card-user-info">
                <GetString
                  fontColor="#151515"
                  fontSize="12px"
                  fontStyle="semibold"
                  text={`${moment(order.orderPlacedAt).format(
                    'h:mm A'
                  )} Order Place`}
                />
                <span>
                  <GetString
                    fontSize="12px"
                    fontStyle="semibold"
                    text={order.refOrderNumber}
                  />{' '}
                  {/* <img alt="navigation" src={SHARED_SVGS.Navigation} />{' '} */}
                  <GetString
                    fontSize="12px"
                    fontColor="#44546F"
                    text={`${order.totalQuantity} SKUs • ${getFormattedAmount(
                      Number(order.totalWithTax)
                    )}`}
                  />
                </span>
              </div>
            </div>
            <div
              style={{
                border: '1px solid #EEEFF2',
                marginLeft: '40px',
              }}
            />
          </>
        ))}
        {visits?.activities?.payments?.map((payment) => (
          <>
            <div className="visited-card-user-avatar">
              <img alt="order-add" src={SHARED_SVGS.PaymentCollect} />
              <div className="visited-card-user-info">
                <GetString
                  text={`${moment(payment.paymentDate)
                    .utc()
                    .format('h:mm A')} Payment Collected`}
                  fontSize="12px"
                  fontStyle="semibold"
                  fontColor="#151515"
                />
                <div
                  style={{
                    ...globalStyles.displayFlex,
                    ...globalStyles.flexRowAlCenter,
                    gap: '6px',
                  }}
                >
                  <GetString
                    text={`${getFormattedAmount(
                      Number(payment.amountPaid)
                    )} • ${payment.paymentMode} • `}
                    fontSize="12px"
                    fontStyle="semibold"
                    fontColor="#44546F"
                  />

                  <GetString
                    text={payment.paymentRefCode}
                    fontSize="12px"
                    // fontColor="#32A7E8"
                    // showTextUnderLine={true}
                    // style={{ cursor: 'pointer' }}
                  />
                  {/* <img alt="navigation" src={SHARED_SVGS.Navigation} /> */}
                </div>
              </div>
            </div>
            <div
              style={{
                border: '1px solid #EEEFF2',
                marginLeft: '40px',
              }}
            />
          </>
        ))}
        <div className="visited-card-loaction">
          <div
            style={{
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlFlexStart,
            }}
          >
            <img
              alt="location"
              src={SHARED_SVGS.LocationCheckIn}
              height={'24px'}
              width={'24px'}
            />
            <div className="visited-card-location-detail">
              <GetString
                text={`${moment(visits?.visitedDateTime).format(
                  'h:mm A'
                )} Check In`}
                fontSize="12px"
                fontColor="#151515"
                fontStyle="semibold"
              />
              <GetString
                text={`Address: ${isEmpty(location) ? '-' : location}`}
                fontSize="12px"
                fontColor="#44546F"
              />
              <GetString
                text={` Lat & Long: ${visits?.lat}, ${visits?.lng}`}
                fontSize="12px"
                fontColor="#44546F"
              />
              <div className="visited-card-status">
                {getLocationStatus().icon}
                {getLocationStatus().message}
              </div>
              {/* {getLocationStatus().btnText && !modifyLocation && (
              <Button
                //@ts-ignore
                onClick={() => getLocationStatus()?.onButtonClick(visits?.id)}
                style={{
                  fontFamily: 'Segoe-UI-VF',
                  fontSize: '14px',
                  color: 'white',
                  padding: '4px 12px',
                  maxWidth: 'fit-content',
                  borderRadius: '8px',
                  backgroundColor: '#32A7E8',
                  boxShadow: 'none',
                  textTransform: 'capitalize',
                }}
              >
                {getLocationStatus().btnText}
              </Button>
            )} */}
              {/* here */}
              {modifyLocation === visits?.id && (
                <>
                  <div
                    style={{
                      border: '1px solid #EEEFF2',
                      margin: '12px 0px',
                    }}
                  />
                  <GetString
                    text={
                      isEmpty(
                        visits?.customerDetails?.physicalAddress?.address1
                      ) ||
                      isEmpty(
                        visits?.customerDetails?.physicalAddress?.address2
                      )
                        ? 'Find the location from below'
                        : 'Choose the location or search and find the location from below'
                    }
                    fontColor="#44546F"
                    fontSize="12px"
                  />
                  {visits?.locationStatus !== VisitLocationStatus.UNAVAILABLE &&
                    (!isEmpty(
                      visits?.customerDetails?.physicalAddress?.address1
                    ) ||
                      !isEmpty(
                        visits?.customerDetails?.physicalAddress?.address2
                      )) && (
                      <div className="visited-card-address-suggestion">
                        <Radio
                          size="small"
                          checked={false}
                          onChange={() => {}}
                          style={{
                            padding: '0px',
                            color: `${true ? '#758195' : '#32A7E8'}`,
                          }}
                        />
                        <div className="visited-card-location-detail">
                          <GetString
                            text={`${visits?.customerDetails?.physicalAddress?.address1} ${visits?.customerDetails?.physicalAddress?.address2}`}
                            fontColor="#44546F"
                            fontSize="12px"
                          />
                        </div>
                      </div>
                    )}
                  <div
                    style={{
                      border: '1px solid #EEEFF2',
                      margin: '12px 0px',
                    }}
                  />
                  <MultiSelect
                    endAdornment={
                      <img alt="search-glass" src={SHARED_SVGS.searchIcon} />
                    }
                    singleSelect={true}
                    setAvatar={
                      <img
                        alt="location"
                        src={SHARED_SVGS.LocationIcon}
                        width={'24px'}
                        height={'24px'}
                      />
                    }
                    options={geoAddressOption}
                    value={{ id: updatedLatLng.id, name: updatedLatLng.name }}
                    onSelectValue={(val) => {
                      setUpdatedLatLng(val);
                    }}
                    placeholder={'Search Location'}
                    customInputStyle={{
                      minHeight: '36px',
                      padding: '0px',
                    }}
                    customMultiSelectStyle={{ width: '100%' }}
                  />
                  <div className="visited-card-update-user">
                    <img
                      alt="check-box"
                      src={
                        updateCustomer === visits?.id
                          ? SHARED_SVGS.CheckBoxZonoBlue
                          : SHARED_SVGS.UncheckedBox
                      }
                      onClick={() => {
                        updateCustomer === ''
                          ? setUpdateCustomer(visits?.id)
                          : setUpdateCustomer('');
                      }}
                    />
                    <GetString
                      text="Update address in customer profile"
                      fontSize="12px"
                      fontColor="#44546F"
                    />
                  </div>
                  <DualButton
                    primary={{
                      text: 'Save Location',
                      width: '130px',
                      onClick: () => updateLoaction(visits?.id),
                    }}
                    secondary={{
                      text: 'Cancel',
                      width: '130px',
                      fontColor: '#44546F',
                      onClick: () => {
                        setModifyLocation('');
                        setUpdatedLatLng({
                          name: '',
                          id: '',
                          latLng: { lat: null, lng: null },
                        });
                      },
                    }}
                  />
                </>
              )}
            </div>
          </div>

          {/* here */}

          {!_.isNull(visits?.checkoutTime) && (
            <div
              className="visited-card-loaction"
              style={{ ...globalStyles.flexRowAlFlexStart }}
            >
              <img
                alt="location"
                src={SHARED_SVGS.LocationCheckIn}
                height={'24px'}
                width={'24px'}
              />
              <div className="visited-card-location-detail">
                <GetString
                  text={`${moment(visits?.checkoutTime).format(
                    'h:mm A'
                  )} Check Out`}
                  fontSize="12px"
                  fontColor="#151515"
                  fontStyle="semibold"
                />
                {/* <GetString
                  text={`Address: ${isEmpty(location) ? '-' : location}`}
                  fontSize="12px"
                  fontColor="#44546F"
                />
                <GetString
                  text={` Lat & Lon: ${visits?.lat}, ${visits?.lng}`}
                  fontSize="12px"
                  fontColor="#44546F"
                /> */}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default React.memo(VisitedCard);
