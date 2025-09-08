import React, { useEffect, useState } from 'react';
import { SVGS } from '../../../../assets';
import { Switcher, ZoHubInputText } from '../../../../components';
import { DispatchNoteState } from '@zonofi/zono-money-store';
import { switcherStyles } from '../../../../constants';
import { View } from '../../../../common';
import { getImageIcon } from '../getImageIcon';
import { ReactComponent as PhoneIcon } from '@zonofi/svg-icons/phone-icon.svg';

interface TransporterVehicleDetailsProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
}
interface getStringProps {
  text: string;
  fontSize?: string;
  fontStyle?: 'semibold' | 'regular';
  marginTop?: string;
  marginBottom?: string;
}

const TransporterVehicleDetails = (props: TransporterVehicleDetailsProps) => {
  const { dispatchNoteData, onChange } = props;
  const [showTransporterVehicleDetails, setTransporterVehicleDetails] =
    React.useState(false);

  const [transportVehicle, setTranspostVehicle] = useState({
    status: false,
    msg: '',
  });

  const [vechileNumber, setVechileNumber] = React.useState('');
  const getString: React.FC<getStringProps> = ({
    text,
    fontSize,
    fontStyle,
    marginTop,
    marginBottom,
  }) => {
    const fontConfig =
      fontStyle === 'semibold'
        ? { fontFamily: 'Segoe-UI-VF', fontWeight: 500 }
        : { fontFamily: 'Segoe-UI-VF' };
    return (
      <span
        style={{
          ...fontConfig,
          fontSize: fontSize || '14px',
          color: '#1D1D22',
          marginBottom: marginBottom || '4px',
          marginTop: marginTop || '12px',
        }}
      >
        {text}
      </span>
    );
  };

  const styleInputContainer: React.CSSProperties = {
    fontFamily: 'Segoe-UI-VF',
    fontSize: '14px',
    color: '#091E42',
    padding: '6px 8px',
  };

  React.useEffect(() => {
    // const { success, error } = vechileValidate(
    //   vechileNumber || dispatchNoteData.vehicleNumber
    // );
    // setTranspostVehicle({ status: success, msg: error || '' });

    // if (success) {
    onChange('vehicleNumber', vechileNumber || dispatchNoteData.vehicleNumber);
    // } else if (dispatchNoteData.vehicleNumber) {
    // onChange('vehicleNumber', '');
    // }
  }, [vechileNumber]);

  const onChangePhoneNumber = (value: string) => {
    onChange('driverPhoneNumber', value);
  };

  useEffect(() => {
    const { transporterName, vehicleNumber, driverName, driverPhoneNumber } =
      dispatchNoteData;
    if (transporterName || vehicleNumber || driverName || driverPhoneNumber) {
      setTransporterVehicleDetails(true);
    }
    // else {
    //   setTransporterVehicleDetails(false);
    // }
  }, [dispatchNoteData]);

  const resetData = () => {
    onChange('transporterName', '');
    onChange('vehicleNumber', '');
    onChange('driverName', '');
    onChange('driverPhoneNumber', '');
  };

  return (
    <View className="invoice-form-container-input-dispatch-note-form-container-main">
      <View className="invoice-form-container-input-dispatch-note-form-container-main-switch">
        <Switcher
          checked={showTransporterVehicleDetails}
          onClick={() => {
            setTransporterVehicleDetails(!showTransporterVehicleDetails);
            showTransporterVehicleDetails && resetData();
          }}
          switcherStyles={switcherStyles}
        />
        {getString({
          text: 'Transporter Vehicle Details',
          fontSize: '14px',
          fontStyle: 'semibold',
          marginTop: '0px',
          marginBottom: '0px',
        })}
      </View>
      {showTransporterVehicleDetails && (
        <View className="invoice-form-container-input-dispatch-note-form-container-main-input">
          {getString({
            text: 'Can you provide the Transporter Name?',
            fontSize: '12px',
          })}
          <ZoHubInputText
            name={'transporterName'}
            placeholder="Transporter Name"
            value={dispatchNoteData.transporterName}
            onBlur={() => {}}
            startAdornment={getImageIcon(SVGS.Truck, '0px')}
            inputFieldProps={{
              style: styleInputContainer,
              onChange: (e) => {
                onChange('transporterName', e.target.value);
              },
            }}
            textFeildStyleProps={{
              minHeight: '32px',
            }}
          />
          {getString({ text: 'What is the vehicle number?', fontSize: '12px' })}
          <ZoHubInputText
            name={'vehicleNumber'}
            placeholder="Vehicle number"
            value={dispatchNoteData.vehicleNumber}
            startAdornment={getImageIcon(SVGS.Steering, '0px')}
            // error={vechileNumber !== '' && !transportVehicle.status}
            helperText={
              vechileNumber !== '' && !transportVehicle.status
                ? transportVehicle.msg
                : ''
            }
            onBlur={() => {}}
            inputFieldProps={{
              maxLength: 10,
              style: styleInputContainer,
              onChange: (e) => {
                setVechileNumber(e.target.value.toUpperCase());
              },
            }}
            textFeildStyleProps={{
              minHeight: '32px',
            }}
          />
          {getString({
            text: 'Provide the driver name and phone number if you know',
            fontSize: '12px',
          })}
          <ZoHubInputText
            name={'driverName'}
            placeholder="Driver name"
            onBlur={() => {}}
            value={dispatchNoteData.driverName}
            startAdornment={getImageIcon(SVGS.DriverIcon, '0px')}
            inputFieldProps={{
              style: styleInputContainer,
              onChange: (e) => {
                onChange('driverName', e.target.value);
              },
            }}
            textFeildStyleProps={{
              minHeight: '32px',
            }}
          />
          <ZoHubInputText
            name={'driverPhone'}
            placeholder="Driver phone number"
            onBlur={() => {}}
            error={
              dispatchNoteData.driverPhoneNumber !== '' &&
              dispatchNoteData.driverPhoneNumber.length !== 10
            }
            helperText={
              dispatchNoteData.driverPhoneNumber !== '' &&
              dispatchNoteData.driverPhoneNumber.length !== 10
                ? 'Please enter valid phone number'
                : ''
            }
            startAdornment={<PhoneIcon color="#000" />}
            inputFieldProps={{
              style: styleInputContainer,
              value: dispatchNoteData.driverPhoneNumber,
              maxLength: 10,
              onChange: (e) => {
                onChange('driverPhoneNumber', e?.target?.value);
              },
            }}
            textFeildStyleProps={{
              minHeight: '32px',
            }}
          />
        </View>
      )}{' '}
    </View>
  );
};

export default TransporterVehicleDetails;
