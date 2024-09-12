import React from 'react';
import getString from '../getString';
import DropDown from '../drop-down';
import { SwitchComponent } from '@zonofi/ui-components';
import { SHARED_SVGS } from '@zonofi/shared';
import { DispatchNoteState } from '../../index';

const getImageIcon = (src: string, marginLeft?: string, size?: string) => {
  return (
    <img
      alt="icon"
      src={src}
      width={size || '20px'}
      height={size || '20px'}
      style={{ marginLeft: marginLeft || '8px', color: '#091E42' }}
    />
  );
};

interface ReferenceProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
}

const Reference = (props: ReferenceProps) => {
  const { dispatchNoteData, onChange } = props;
  const [showReference, setReference] = React.useState(false);
  return (
    <div className="dispatch-note-from">
      <div
        style={{
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
          marginBottom: '4px',
        }}
      >
        <SwitchComponent
          checked={showReference}
          onClick={() => {
            setReference(!showReference);
          }}
        />
        {getString({
          text: 'Reference',
          fontSize: '14px',
          fontStyle: 'semibold',
          marginTop: '0px',
          marginBottom: '0px',
        })}
      </div>
      {showReference && (
        <>
          {getString({
            text: 'Please select the order number and invoice number for this dispatch.',
            fontSize: '12px',
          })}
          <DropDown
            value={dispatchNoteData.selectedOrder}
            placeholder="Select order"
            onChange={(e) => onChange('selectedOrder', e)}
            startAdornment={getImageIcon(SHARED_SVGS.Order, '0px', '28px')}
          />
          <div style={{ marginTop: '12px' }} />
          <DropDown
            value={dispatchNoteData.selectedInvoice}
            onChange={(e) => onChange('selectedInvoice', e)}
            placeholder="Select invoice"
            startAdornment={getImageIcon(SHARED_SVGS.Invoice, '0px', '28px')}
          />
        </>
      )}
    </div>
  );
};

export default Reference;
