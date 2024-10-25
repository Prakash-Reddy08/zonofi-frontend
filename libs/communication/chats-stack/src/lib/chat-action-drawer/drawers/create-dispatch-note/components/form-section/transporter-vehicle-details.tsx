import React, { useContext, useEffect, useState } from 'react';
import {
  InputText,
  mobileNumberValidateWhileTyping,
  vechileValidateWhileTyping,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { SwitchComponent } from '@zonofi/ui-components';
import { DispatchNoteState } from '../../create-dispatch-note';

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

const getImageIcon = (src: string) => {
  return (
    <img
      alt="icon"
      src={src}
      width={'20px'}
      height={'20px'}
      style={{ marginLeft: '8px', color: '#091E42' }}
    />
  );
};

const TransporterVehicleDetails = (props: TransporterVehicleDetailsProps) => {
  const { dispatchNoteData, onChange } = props;
  const { theme } = useContext(ThemeContext);
  const [showTransporterVehicleDetails, setTransporterVehicleDetails] =
    React.useState(false);

  const [transportVehicle, setTranspostVehicle] = useState({
    status: false,
    msg: '',
  });

  const [vechileNumber, setVechileNumber] = React.useState(
    dispatchNoteData.vehicleNumber
  );
  const getString: React.FC<getStringProps> = ({
    text,
    fontSize,
    fontStyle,
    marginTop,
    marginBottom,
  }) => {
    const fontConfig =
      fontStyle === 'semibold'
        ? { ...theme.fontConfig.semiBold }
        : { ...theme.fontConfig.regular };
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
    ...theme.fontConfig.regular,
    fontSize: '14px',
    color: '#091E42',
    padding: '6px 8px',
  };

  // React.useEffect(() => {
  //   const { success, error } = vechileValidateWhileTyping(
  //     vechileNumber || dispatchNoteData.vehicleNumber
  //   );
  //   setTranspostVehicle({ status: success, msg: error || '' });

  //   if (success) {
  //     onChange(
  //       'vehicleNumber',
  //       vechileNumber || dispatchNoteData.vehicleNumber
  //     );
  //   } else if (dispatchNoteData.vehicleNumber) {
  //     onChange('vehicleNumber', '');
  //   }
  // }, [vechileNumber]);

  const onChangePhoneNumber = (value: string) => {
    const { success } = mobileNumberValidateWhileTyping(
      value || dispatchNoteData.driverPhoneNumber
    );
    if (success) {
      onChange('driverPhoneNumber', value);
    }
  };

  useEffect(() => {
    const { transporterName, vehicleNumber, driverName, driverPhoneNumber } =
      dispatchNoteData;
    if (transporterName || vehicleNumber || driverName || driverPhoneNumber) {
      setTransporterVehicleDetails(true);
    } else {
      setTransporterVehicleDetails(false);
    }
  }, [dispatchNoteData]);

  const resetData = () => {
    onChange('transporterName', '');
    onChange('vehicleNumber', '');
    onChange('driverName', '');
    onChange('driverPhoneNumber', '');
  };

  return (
    <div className="dispatch-note-from">
      <div className="dispatch-note-switch-title">
        <SwitchComponent
          checked={showTransporterVehicleDetails}
          onClick={() => {
            setTransporterVehicleDetails(!showTransporterVehicleDetails);
            showTransporterVehicleDetails && resetData();
          }}
        />
        {getString({
          text: 'Transporter Vehicle Details',
          fontSize: '14px',
          fontStyle: 'semibold',
          marginTop: '0px',
          marginBottom: '0px',
        })}
      </div>
      {showTransporterVehicleDetails && (
        <>
          {getString({
            text: 'Can you provide the Transporter Name?',
            fontSize: '12px',
          })}
          <InputText
            name={'transporterName'}
            placeholder="Transporter Name"
            value={dispatchNoteData.transporterName}
            onBlur={() => {}}
            startAdornment={getImageIcon(SHARED_SVGS.Truck)}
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
          <InputText
            name={'vehicleNumber'}
            placeholder="Vehicle number"
            startAdornment={getImageIcon(SHARED_SVGS.Steering)}
            // error={vechileNumber !== '' && !transportVehicle.status}
            // helperText={
            //   vechileNumber !== '' && !transportVehicle.status
            //     ? transportVehicle.msg
            //     : ''
            // }
            onBlur={() => {}}
            inputFieldProps={{
              value: dispatchNoteData.vehicleNumber,
              maxLength: 10,
              style: styleInputContainer,
              onChange: (e) => {
                onChange('vehicleNumber', e.target.value);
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
          <InputText
            name={'driverName'}
            placeholder="Driver name"
            onBlur={() => {}}
            value={dispatchNoteData.driverName}
            startAdornment={getImageIcon(SHARED_SVGS.DriverIcon)}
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
          <InputText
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
            startAdornment={getImageIcon(SHARED_SVGS.PhoneIcon)}
            inputFieldProps={{
              style: styleInputContainer,
              value: dispatchNoteData.driverPhoneNumber,
              maxLength: 10,
              onChange: (e) => {
                onChangePhoneNumber(e.target.value);
              },
            }}
            textFeildStyleProps={{
              minHeight: '32px',
              marginTop: '8px',
            }}
          />
        </>
      )}{' '}
    </div>
  );
};

export default TransporterVehicleDetails;
