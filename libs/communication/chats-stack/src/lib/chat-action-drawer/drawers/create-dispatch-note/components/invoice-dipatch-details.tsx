import React, { useContext } from 'react';
import getString from './getString';
import { ZoDatePicker, ZoSwitch } from '@zonofi/zo-components';
import { InputText, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { DispatchNoteState } from '../create-dispatch-note';

import dayjs from 'dayjs';
import { onlyDigits } from '@zonofi/common';

interface DispatchDetailsProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
  actionStatus: boolean;
  errorInput: string;
}

const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
  return (
    <img
      alt="icon"
      src={src}
      width={size || '20px'}
      height={size || '20px'}
      style={{ marginLeft: marginLeft || '8px' }}
    />
  );
};

const InvoiceDispatchDetails = (props: DispatchDetailsProps) => {
  const { dispatchNoteData, onChange, errorInput } = props;
  const { theme } = useContext(ThemeContext);

  // const isDispatchDetailsDisplay =
  //   dispatchNoteData?.awbLrDocketNumber !== '' ||
  //   dispatchNoteData?.dispatchDate !== '' ||
  //   dispatchNoteData?.totalBox !== '' ||
  //   dispatchNoteData?.totalWeight !== '';

  const [showDispathDetails, setshowDispathDetails] = React.useState(false);

  const updateDispatchData =
    props.actionStatus === true || dispatchNoteData.isDispatchSelected === true;
  const onDateChange = (val: any) => {
    const date = dayjs(val).format('YYYY-MM-DD');

    onChange('dispatchDate', date);
  };

  // useEffect(() => {
  //   setshowDispathDetails(isDispatchDetailsDisplay);
  // }, [dispatchNoteData]);

  // useEffect(() => {
  //   const { totalBox, dispatchDate, awbLrDocketNumber,totalWeight,isDispatchSelected } = dispatchNoteData;
  //   if (totalBox || dispatchDate || awbLrDocketNumber || totalWeight) {
  //     if (!isDispatchSelected){
  //       setshowDispathDetails(true);
  //       onChange('isDispatchSelected',true)
  //     }
  //   }
  // }, [dispatchNoteData]);

  return (
    <div className="dispatch-note-from" style={{ marginTop: '16px' }}>
      {props.actionStatus ? (
        <>
          {getString({
            text: 'Dispatch details',
            fontStyle: 'semibold',
            marginTop: '24px',
            marginBottom: '12px',
          })}
        </>
      ) : (
        <div className="dispatch-note-switch-title">
          <ZoSwitch
            checked={dispatchNoteData?.isDispatchSelected}
            onClick={() => {
              console.log('is checked working');
              if (dispatchNoteData?.isDispatchSelected) {
                onChange(
                  'isDispatchSelected',
                  !dispatchNoteData?.isDispatchSelected
                );
                onChange('awbLrDocketNumber', '');
              }
              setshowDispathDetails(!showDispathDetails);
              onChange(
                'isDispatchSelected',
                !dispatchNoteData?.isDispatchSelected
              );
            }}
          />
          {getString({
            text: 'Dispatch details',
            fontSize: '14px',
            fontStyle: 'semibold',
            marginTop: '0px',
            marginBottom: '0px',
          })}
        </div>
      )}
      {updateDispatchData && (
        <>
          {getString({
            text: 'AWB / LR / Docket Number*',
            fontSize: '12px',
          })}
          <InputText
            name={'awb'}
            onBlur={() => {}}
            helperText="Required Field "
            value={dispatchNoteData.awbLrDocketNumber}
            placeholder="AWB / LR / Docket Number"
            error={errorInput === 'awbLrDocketNumber' || false}
            inputFieldProps={{
              style: {
                ...theme.fontConfig.regular,
                fontSize: '14px',
                color: '#091E42',
                padding: '6px 12px',
              },
              onChange: (e) => {
                onChange('awbLrDocketNumber', e.target.value);
              },
            }}
            textFeildStyleProps={{
              height: '32px',
            }}
          />
          {getString({ text: 'Select the dispatch date*', fontSize: '12px' })}
          <ZoDatePicker
            label={''}
            disablePast
            error={errorInput === 'dispatchDate' || false}
            onChange={(val) => {
              onDateChange(val);
            }}
            value={dispatchNoteData.dispatchDate}
            placeholder="Select date"
            startAdornment={getImageIcon(SHARED_SVGS.CalendarIcon, '0px')}
            inputFieldProps={{ padding: '6px 8px' }}
            dateFeildStyleProps={{ padding: '6px 8px' }}
          />
          {getString({
            text: 'Please enter the number of boxes you are sending or the total weight of the package.*',
            fontSize: '12px',
          })}
          <div
            style={{
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <InputText
              name={'box'}
              onBlur={() => {}}
              placeholder="Total Box"
              startAdornment={getImageIcon(SHARED_SVGS.Assets)}
              inputFieldProps={{
                style: {
                  ...theme.fontConfig.regular,
                  fontSize: '14px',
                  color: '#091E42',
                  padding: '6px 8px',
                },
                value: dispatchNoteData.totalBox,
                onChange: (e) => {
                  if (
                    onlyDigits(e.target.value || dispatchNoteData.totalBox)
                      .success
                  ) {
                    if (dispatchNoteData.totalWeight) {
                      onChange('totalWeight', '');
                    }
                    onChange('totalBox', e.target.value);
                  }
                },
              }}
              textFeildStyleProps={{
                height: '32px',
                width: '100%',
              }}
            />
            <span
              style={{
                ...theme.fontConfig.bold,
                fontSize: '8px',
                color: '#AAAAAA',
              }}
            >
              OR
            </span>
            <InputText
              name={'weight'}
              onBlur={() => {}}
              placeholder="Total Weight"
              startAdornment={getImageIcon(SHARED_SVGS.Weight)}
              inputFieldProps={{
                style: {
                  ...theme.fontConfig.regular,
                  fontSize: '14px',
                  color: '#091E42',
                  padding: '6px 8px',
                },
                value: dispatchNoteData.totalWeight,
                onChange: (e) => {
                  if (
                    onlyDigits(e.target.value || dispatchNoteData.totalWeight)
                      .success
                  ) {
                    if (dispatchNoteData.totalBox) {
                      onChange('totalBox', '');
                    }
                    onChange('totalWeight', e.target.value);
                  }
                },
              }}
              textFeildStyleProps={{
                height: '32px',
                width: '100%',
              }}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default InvoiceDispatchDetails;
