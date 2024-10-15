import React, { useContext } from 'react';
import { Avatar, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Button, Radio } from '@mui/material';
import { getFormattedAmount, VisitLocationStatus } from '@zonofi/common';
import { DualButton, GetString, MultiSelect } from '@zonofi/ui-components';
import { SVGS } from '@zonofi/seller-components';
import { VisitResponse } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { CustomerDetailsDrawer } from '@zonofi/commerce-customers-stack';
import { UseActivityTabState, UseGoogleMapState } from '../hooks/modal';
import moment from 'moment';
import { useVisitedCard } from '../hooks/useVisitedCard';
interface VisitedCarsProps {
  visits: VisitResponse;
  activityData: UseActivityTabState;
  mapData: UseGoogleMapState;
}

export const VisitedCard = (props: VisitedCarsProps) => {
  const { visits, activityData, mapData } = props;
  const { theme } = useContext(ThemeContext);
  const {
    modifyLocation,
    isCustomerDetailsDrawerOpen,
    selectedId,
    updateCustomer,
    setUpdateCustomer,
    setSelectedId,
    setIsCustomerDetailsDrawerOpen,
    setModifyLocation,
  } = activityData;
  const { geoAddressOption, getGeoLocation } = mapData;
  const { setUpdatedLatLng, updateLoaction } = useVisitedCard();
  const getString = ({ text, color }) => {
    return (
      <span
        style={{
          ...theme.fontConfig.regular,
          fontSize: '12px',
          color: color || '#2ABB7F',
        }}
      >
        {text}
      </span>
    );
  };

  const getLocationStatus = () => {
    switch (visits.locationStatus) {
      case VisitLocationStatus.UNAVAILABLE:
        return {
          icon: <SHARED_SVGS.OutlineWarning color="#8C3CFF" />,
          btnText: 'Save Location',
          onButtonClick: () => {},
          message: getString({
            text: 'New location detected.',
            color: '#8C3CFF',
          }),
        };
      case VisitLocationStatus.INCORRECT:
        return {
          icon: <SHARED_SVGS.OutlineWarning color="#DD360C" />,
          btnText: 'Modify Location',
          onButtonClick: () => {
            setModifyLocation(true);
          },
          message: getString({
            text: 'Check-in detected at an incorrect location.',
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

  return (
    <>
      <div className="visited-card">
        <div className="visited-card-user-avatar">
          <Avatar size={32} cfa={true} title="Nagarjuna Agri Tech Ltd" />
          <div className="visited-card-user-info">
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '14px',
                color: '#32A7E8',
                textTransform: 'capitalize',
                textDecoration: 'underline',
                cursor: 'pointer',
              }}
              onClick={() => {
                setSelectedId(visits.customerId);
                setIsCustomerDetailsDrawerOpen(true);
              }}
            >
              {visits.customerDetails.name}
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '12px',
                color: '#758195',
              }}
            >
              {`+91 ${visits.customerDetails.phone.slice(3)} ${
                !isEmpty(visits.customerDetails.location)
                  ? '•' + visits.customerDetails.location
                  : ''
              }`}
            </span>
          </div>
        </div>
        <div style={{ border: '1px solid #EEEFF2', margin: '0 -16px' }} />
        {visits.activities.orders.map((order) => (
          <>
            <div className="visited-card-user-avatar">
              <img alt="order-add" src={SHARED_SVGS.OrderPlaced} />
              <div className="visited-card-user-info">
                <span
                  style={{
                    ...theme.fontConfig.semiBold,
                    fontSize: '12px',
                    color: '#151515',
                  }}
                >
                  {`${moment(visits.visitedDateTime).format(
                    'h:mm A'
                  )} Order Placed`}
                </span>
                <span>
                  {/* <span
                        style={{
                          ...theme.fontConfig.semiBold,
                          fontSize: '12px',
                          color: '#32A7E8',
                          textDecoration: 'underline',
                        }}
                      >
                        {`328238942834`}
                      </span> */}
                  <span
                    style={{
                      ...theme.fontConfig.regular,
                      fontSize: '12px',
                      color: '#44546F',
                    }}
                  >
                    {`${order.totalLineItems} SKUs • ${getFormattedAmount(
                      Number(order.totalWithTax)
                    )}`}
                  </span>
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
        {visits.activities.payments.map((payment) => (
          <>
            <div className="visited-card-user-avatar">
              <img alt="order-add" src={SHARED_SVGS.PaymentCollect} />
              <div className="visited-card-user-info">
                <span
                  style={{
                    ...theme.fontConfig.semiBold,
                    fontSize: '12px',
                    color: '#151515',
                  }}
                >
                  {`${moment(visits.visitedDateTime).format(
                    'h:mm A'
                  )} Payment Collected`}
                </span>
                <span>
                  {/* <span
                        style={{
                          ...theme.fontConfig.semiBold,
                          fontSize: '12px',
                          color: '#32A7E8',
                          textDecoration: 'underline',
                        }}
                      >
                        {`328238942834`}
                      </span> */}
                  <span
                    style={{
                      ...theme.fontConfig.regular,
                      fontSize: '12px',
                      color: '#44546F',
                    }}
                  >
                    {`${getFormattedAmount(Number(payment.amountPaid))} • ${
                      payment.paymentMode
                    } `}
                  </span>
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
        <div className="visited-card-loaction">
          <img
            alt="location"
            src={SHARED_SVGS.LocationCheckIn}
            height={'24px'}
            width={'24px'}
          />
          <div className="visited-card-location-detail">
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '12px',
                color: '#151515',
              }}
            >
              {`${moment(visits.visitedDateTime).format('h:mm A')} Check In`}
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '12px',
                color: '#44546F',
              }}
            >
              {`${visits.customerDetails.physicalAddress.address1} ${visits.customerDetails.physicalAddress.address2}`}
            </span>
            <div className="visited-card-status">
              {getLocationStatus().icon}
              {getLocationStatus().message}
            </div>
            {getLocationStatus().btnText && !modifyLocation && (
              <Button
                onClick={() => getLocationStatus().onButtonClick()}
                style={{
                  ...theme.fontConfig.regular,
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
            )}
            {/* here */}
            {modifyLocation && (
              <>
                <div
                  style={{
                    border: '1px solid #EEEFF2',
                    margin: '12px 0px',
                  }}
                />
                {getString({
                  text: 'Choose the location or search and find the location from below',
                  color: '#44546F',
                })}
                {(!isEmpty(visits.customerDetails.physicalAddress.address1) ||
                  !isEmpty(
                    visits.customerDetails.physicalAddress.address2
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
                        text={`${visits.customerDetails.physicalAddress.address1} ${visits.customerDetails.physicalAddress.address2}`}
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
                      src={SVGS.Location}
                      width={'24px'}
                      height={'24px'}
                    />
                  }
                  options={geoAddressOption}
                  value={undefined}
                  onSelectValue={(val) => setUpdatedLatLng(val?.latLng)}
                  placeholder={'Search Location'}
                  customInputStyle={{ minHeight: '36px', padding: '0px' }}
                  onclick={() => {
                    isEmpty(geoAddressOption) &&
                      getGeoLocation(Number(visits.lat), Number(visits.lng));
                    console.log('clicked');
                  }}
                />
                <div className="visited-card-update-user">
                  <img
                    alt="check-box"
                    src={
                      updateCustomer
                        ? SHARED_SVGS.CheckBoxZonoBlue
                        : SHARED_SVGS.UncheckedBox
                    }
                    onClick={() => {
                      setUpdateCustomer(!updateCustomer);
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
                    onClick: () => updateLoaction(),
                  }}
                  secondary={{
                    text: 'Cancel',
                    width: '130px',
                    onClick: () => {
                      setModifyLocation(false);
                    },
                  }}
                />
              </>
            )}
          </div>
          {/* here */}
        </div>
      </div>
      <CustomerDetailsDrawer
        open={isCustomerDetailsDrawerOpen}
        closeDrawer={() => setIsCustomerDetailsDrawerOpen(false)}
        selectedId={selectedId}
      />
    </>
  );
};
