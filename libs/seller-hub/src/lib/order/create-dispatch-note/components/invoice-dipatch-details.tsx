import React from 'react';
import getString from './getString';
import { ZoDatePicker } from '../../../components/date-picker';
import { Switcher, ZoHubInputText } from '../../../components';
import { SVGS } from '../../../assets';
import { DispatchNoteState } from '@zonofi/zono-money-store';
import { switcherStyles } from '../../../constants';
import dayjs from 'dayjs';
import { onlyDigits } from '@zonofi/common/functions/validation-rules';
import { Text, View } from '../../../common';
import { getImageIcon } from './getImageIcon';

interface DispatchDetailsProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
  errorInput: string;
}

const InvoiceDispatchDetails = (props: DispatchDetailsProps) => {
  const { dispatchNoteData, onChange, errorInput } = props;

  // const isDispatchDetailsDisplay =
  //   dispatchNoteData?.awbLrDocketNumber !== '' ||
  //   dispatchNoteData?.dispatchDate !== '' ||
  //   dispatchNoteData?.totalBox !== '' ||
  //   dispatchNoteData?.totalWeight !== '';

  const [showDispathDetails, setshowDispathDetails] = React.useState(false);

  const updateDispatchData = dispatchNoteData.isDispatchSelected === true;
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
    <View className="invoice-form-container-input-dispatch-note-form-container-main">
      <View className="invoice-form-container-input-dispatch-note-form-container-main-switch">
        <Switcher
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
          switcherStyles={switcherStyles}
        />
        {getString({
          text: 'Dispatch details',
          fontSize: '14px',
          fontStyle: 'semibold',
          marginTop: '0px',
          marginBottom: '0px',
        })}
      </View>
      {updateDispatchData && (
        <View className="invoice-form-container-input-dispatch-note-form-container-main-input">
          {getString({
            text: 'AWB / LR / Docket Number*',
            fontSize: '12px',
          })}
          <ZoHubInputText
            name={'awb'}
            onBlur={() => {}}
            helperText="Required Field"
            value={dispatchNoteData.awbLrDocketNumber}
            placeholder="AWB / LR / Docket Number"
            error={errorInput === 'awbLrDocketNumber' || false}
            inputFieldProps={{
              style: {
                fontFamily: 'Segoe-UI-VF',
                fontSize: '14px',
                color: '#091E42',
                padding: '6px 0px',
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
            startAdornment={getImageIcon(SVGS.CalenderIconBlack, '0px')}
            inputFieldProps={{ padding: '6px 8px' }}
            dateFeildStyleProps={{ padding: '6px 8px' }}
          />
          {getString({
            text: 'Please enter the number of boxes you are sending or the total weight of the package.*',
            fontSize: '12px',
          })}
          <View className="invoice-form-container-input-dispatch-note-form-container-main-input gap-10 justify-between center">
            <ZoHubInputText
              name={'box'}
              onBlur={() => {}}
              placeholder="Total Box"
              startAdornment={getImageIcon(SVGS.Assets, '0px')}
              customZoInputContainerStyle={{
                width: '100%',
              }}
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
                width: '100%',
              }}
            />
            <Text className="invoice-form-container-container-main-input-text font-medium">
              OR
            </Text>
            <ZoHubInputText
              name={'weight'}
              onBlur={() => {}}
              placeholder="Total Weight"
              startAdornment={getImageIcon(SVGS.Weight, '0px')}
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
                width: '100%',
              }}
            />
          </View>
        </View>
      )}
    </View>
  );
};

export default InvoiceDispatchDetails;
