import React, { useState } from 'react';
import getString from '../getString';
import { ZoDatePicker, ZoHubInputText } from '../../../../components';
import { DispatchNoteState } from '@zonofi/zono-money-store';
import dayjs from 'dayjs';
import FileUpload from '../file-upload';
import { Skeleton } from '@mui/material';
import { onlyDigits } from '@zonofi/common/functions/validation-rules';
import { SVGS } from '../../../../assets';

interface DispatchDetailsProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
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

const DispatchDetails: React.FC<DispatchDetailsProps> = (props) => {
  const { dispatchNoteData, onChange } = props;
  const [isFocused, setIsFocused] = useState(false);

  const onDateChange = (val: any) => {
    const date = dayjs(val).format('YYYY-MM-DD');
    onChange('dispatchDate', date);
  };

  return (
    <div className="dispatch-note-from" style={{ marginTop: '16px' }}>
      {getString({
        text: 'Upload dispatch note document',
        fontStyle: 'semibold',
        marginTop: '0px',
      })}
      <FileUpload {...props} />
      {getString({
        text: 'Dispatch details',
        fontStyle: 'semibold',
        marginTop: '16px',
        marginBottom: '0px',
      })}

      {dispatchNoteData.isFileUploading ? (
        <Skeleton animation="wave" height={'44px'} />
      ) : (
        <>
          {getString({
            text: 'AWB / LR / Docket Number*',
            fontSize: '12px',
          })}
          <ZoHubInputText
            name={'awb'}
            onFocus={() => setIsFocused(true)} // Highlight on focus
            onBlur={() => setIsFocused(false)} // Remove highlight on blur
            value={dispatchNoteData.awbLrDocketNumber}
            placeholder="AWB / LR / Docket Number"
            inputFieldProps={{
              style: {
                fontFamily: 'Segoe-UI-VF',
                fontSize: '14px',
                color: '#091E42',
                padding: '6px 12px',
                border: `2px solid ${isFocused ? '#3498db' : '#ccc'}`, // Change border color based on focus
                outline: 'none', // Prevent default outline
              },
              onChange: (e) => {
                onChange('awbLrDocketNumber', e.target.value);
              },
            }}
            textFeildStyleProps={{
              height: '32px',
            }}
          />
        </>
      )}

      {dispatchNoteData.isFileUploading ? (
        <Skeleton animation="wave" height={'44px'} />
      ) : (
        <>
          {getString({ text: 'Select the dispatch date*', fontSize: '12px' })}
          <ZoDatePicker
            label={''}
            disablePast
            onChange={(val) => {
              onDateChange(val);
            }}
            value={dispatchNoteData.dispatchDate}
            placeholder="Select date"
            startAdornment={getImageIcon(SVGS.CalenderIcon, '0px')}
            inputFieldProps={{ padding: '6px 8px' }}
            dateFeildStyleProps={{ padding: '6px 8px' }}
          />
        </>
      )}

      {dispatchNoteData.isFileUploading ? (
        <Skeleton animation="wave" height={'44px'} />
      ) : (
        <>
          {getString({
            text: 'Please enter the number of boxes you are sending or the total weight of the package.*',
            fontSize: '12px',
          })}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <ZoHubInputText
              name={'box'}
              onBlur={() => {}}
              placeholder="Total Box"
              startAdornment={getImageIcon(SVGS.Assets)}
              inputFieldProps={{
                style: {
                  fontFamily: 'Segoe-UI-VF',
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
              }}
            />
            <span
              style={{
                fontFamily: 'Segoe-UI-VF',
                fontSize: '8px',
                color: '#AAAAAA',
                fontWeight: 500,
              }}
            >
              OR
            </span>
            <ZoHubInputText
              name={'weight'}
              onBlur={() => {}}
              placeholder="Total Weight"
              startAdornment={getImageIcon(SVGS.Weight)}
              inputFieldProps={{
                style: {
                  fontFamily: 'Segoe-UI-VF',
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
              }}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default DispatchDetails;
