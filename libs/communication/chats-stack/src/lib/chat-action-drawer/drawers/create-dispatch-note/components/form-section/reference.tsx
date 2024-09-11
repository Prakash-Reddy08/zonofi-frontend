import React from 'react';
import getString from '../getString';
import SwitchComponent from 'libs/ui-components/src/switch/switch';

const Reference = () => {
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
          text: 'Destination',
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
          <span>Select order</span>
          <span>Select invoice</span>{' '}
        </>
      )}
    </div>
  );
};

export default Reference;
