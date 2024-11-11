import React from 'react';
import getString from '../getString';
import { SwitchComponent } from '@zonofi/zo-components';
import { SHARED_SVGS } from '@zonofi/shared';
import { DispatchNoteState } from '../../create-dispatch-note';
import useReference from '../../hooks/use-reference';
import SelectOrder from '../select-order';
import SelectInvoice from '../select-invoice';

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

  const {
    getInvoice,
    invoiceOption,
    invoiceResponse,
    orderOption,
    getOrder,
    fetchOrdersResponse,
  } = useReference();

  const resetReferenceData = () => {
    onChange('selectedOrder', []);
    onChange('selectedInvoice', []);
  };

  React.useEffect(() => {
    const { selectedInvoice, selectedOrder } = dispatchNoteData;
    if (selectedInvoice.length !== 0 || selectedOrder.length !== 0) {
      setReference(true);
    } else {
      setReference(false);
    }
  }, [dispatchNoteData]);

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
            showReference && resetReferenceData();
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
          <SelectOrder
            optionList={orderOption}
            isLoading={fetchOrdersResponse.isLoading}
            value={dispatchNoteData.selectedOrder}
            placeholder="Select order"
            onOpenDropDown={() => getOrder()}
            onChange={(e) => onChange('selectedOrder', e)}
            startAdornment={getImageIcon(SHARED_SVGS.Order, '0px', '28px')}
          />
          <div style={{ marginTop: '12px' }} />
          <SelectInvoice
            optionList={invoiceOption}
            isLoading={invoiceResponse.isLoading}
            value={dispatchNoteData.selectedInvoice}
            placeholder="Select Invoice"
            onOpenDropDown={() => getInvoice()}
            onChange={(e) => onChange('selectedInvoice', e)}
            startAdornment={getImageIcon(SHARED_SVGS.Invoice, '0px', '28px')}
          />
        </>
      )}
    </div>
  );
};

export default Reference;
