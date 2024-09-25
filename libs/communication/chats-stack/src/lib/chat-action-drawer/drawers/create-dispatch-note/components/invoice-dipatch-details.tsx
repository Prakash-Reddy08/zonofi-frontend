import React, { useContext, useEffect } from 'react';
import getString from './getString';
import { SwitchComponent } from '@zonofi/ui-components';
import { DatePickers } from '@zonofi/ui-components';
import {
  InputText,
  onlyDigits,
  SHARED_SVGS,
  ThemeContext,
} from '@zonofi/shared';
import { DispatchNoteState } from '../create-dispatch-note';

import dayjs from 'dayjs';


interface DispatchDetailsProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
  actionStatus: boolean;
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
  const { dispatchNoteData, onChange } = props;
  const { theme } = useContext(ThemeContext);
 
  // const isDispatchDetailsDisplay =
  //   dispatchNoteData?.awbLrDocketNumber !== '' ||
  //   dispatchNoteData?.dispatchDate !== '' ||
  //   dispatchNoteData?.totalBox !== '' ||
  //   dispatchNoteData?.totalWeight !== '';

  const [showDispathDetails, setshowDispathDetails] = React.useState(false);
  
  const updateDispatchData =
    props.actionStatus === true || showDispathDetails === true;
  const onDateChange = (val: any) => {
    const date = dayjs(val).format('YYYY-MM-DD');

    onChange('dispatchDate', date);
  };

  // useEffect(() => {
  //   setshowDispathDetails(isDispatchDetailsDisplay);
  // }, [dispatchNoteData]);

  useEffect(() => {
    const { totalBox, dispatchDate, awbLrDocketNumber,totalWeight } = dispatchNoteData;
    if (totalBox || dispatchDate || awbLrDocketNumber || totalWeight) {
      setshowDispathDetails(true);
    }else{
      setshowDispathDetails(false);
    }
  }, [dispatchNoteData]);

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
          <SwitchComponent
            checked={showDispathDetails}
            onClick={() => {
              console.log('is checked working')
              setshowDispathDetails(!showDispathDetails);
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
            value={dispatchNoteData.awbLrDocketNumber}
            placeholder="AWB / LR / Docket Number"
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
          <DatePickers
            label={''}
            disablePast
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
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' ,justifyContent:'space-between'}}>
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
                width:'46%'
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
                width:'46%'
              }}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default InvoiceDispatchDetails;
