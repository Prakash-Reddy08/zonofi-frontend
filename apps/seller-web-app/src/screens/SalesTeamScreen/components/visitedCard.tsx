import React, { useContext } from 'react';
import { Avatar, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Button, Radio } from '@mui/material';
import { VisitLocationStatus } from '@zonofi/common';
import { GetString, MultiSelect } from '@zonofi/ui-components';
import { useActivityTab } from '../hooks/useActivityTab';
import { SVGS } from '@zonofi/seller-components';
import { VisitResponse } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { CustomerDetailsDrawer } from '@zonofi/commerce-customers-stack';

interface VisitedCarsProps {
  visits: VisitResponse;
}

export const VisitedCard = (props: VisitedCarsProps) => {
  const { visits } = props;
  const { theme } = useContext(ThemeContext);
  const {
    modifyLocation,
    isCustomerDetailsDrawerOpen,
    selectedId,
    setSelectedId,
    setIsCustomerDetailsDrawerOpen,
    setModifyLocation,
  } = useActivityTab();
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
          icon: <SHARED_SVGS.WarningIconComponent color="#8C3CFF" />,
          btnText: 'Save Location',
          onButtonClick: () => {},
          message: getString({
            text: 'New location detected.',
            color: '#8C3CFF',
          }),
        };
      case VisitLocationStatus.INCORRECT:
        return {
          icon: <SHARED_SVGS.WarningIconComponent color="#DD360C" />,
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
          icon: <SHARED_SVGS.WarningIconComponent color="#2ABB7F" />,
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
                cursor:'pointer'
              }}
              onClick={()=> {setSelectedId(visits.customerId); setIsCustomerDetailsDrawerOpen(true)}}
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
              {`05:42PM Order Placed`}
            </span>
            <span>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  fontSize: '12px',
                  color: '#32A7E8',
                  textDecoration: 'underline',
                }}
              >
                {`328238942834`}
              </span>
              <span
                style={{
                  ...theme.fontConfig.regular,
                  fontSize: '12px',
                  color: '#44546F',
                }}
              >
                {`  10 SKUs • ₹39,433`}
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
              {`05:42PM Check In`}
            </span>
            <span
              style={{
                ...theme.fontConfig.regular,
                fontSize: '12px',
                color: '#44546F',
              }}
            >
              Civil Hospital, 4-150, near Kondapur, Sri Ram Nagar, Kondapur,
              Telangana 500084. Lat & Lon: 17.4624561, 78.3503435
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
                      text={'Arigato Universe Ltd'}
                      fontColor="#44546F"
                      fontSize="12px"
                      fontStyle="semibold"
                    />
                    <GetString
                      text={
                        'Civil Hospital, 4-150, near Kondapur, Sri Ram Nagar, Kondapur, Telangana 500084. Lat & Lon: 17.4624561, 78.3503435'
                      }
                      fontColor="#44546F"
                      fontSize="12px"
                    />
                  </div>
                </div>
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
                  options={[]}
                  value={undefined}
                  onSelectValue={() => {}}
                  placeholder={'Search Location'}
                  customInputStyle={{ minHeight: '36px', padding: '0px' }}
                />
                <div className="visited-card-update-user">
                  <img alt="check-box" src={SHARED_SVGS.UncheckedBox} />
                  <GetString
                    text="Update address in customer profile"
                    fontSize="12px"
                    fontColor="#44546F"
                  />
                </div>
                <div className="save-cancel-btn">
                  <Button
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
                    Save Location
                  </Button>
                  <Button
                    onClick={() => {
                      setModifyLocation(false);
                    }}
                    style={{
                      ...theme.fontConfig.regular,
                      fontSize: '14px',
                      color: '#44546F',
                      padding: '4px 12px',
                      minWidth: '110px',
                      borderRadius: '8px',
                      backgroundColor: '#DCDFE4',
                      boxShadow: 'none',
                      textTransform: 'capitalize',
                    }}
                  >
                    Cancel
                  </Button>
                </div>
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
