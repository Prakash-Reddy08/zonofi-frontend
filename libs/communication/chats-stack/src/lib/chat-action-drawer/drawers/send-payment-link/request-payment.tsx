import { InputAdornment, TextField } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import React from 'react';

interface RequestPaymentProps {}

export const RequestPayment: React.FC<RequestPaymentProps> = () => {
  const { theme } = React.useContext(ThemeContext);

  return (
    <div className="request-payment-view">
      <div className="payment-form">
        <div
          style={{
            ...theme.fontConfig.semiBold,
            color: theme.text.primary,
            fontSize: 14,
          }}
        >
          Payment Details
        </div>
        <TextField
          id="outlined-basic"
          label="Invoice Amount"
          variant="outlined"
          required={true}
          placeholder="Enter amount"
          name={'invoiceAmount'}
          inputProps={{
            style: { fontSize: 13 },
          }}
          InputLabelProps={{ style: { fontSize: 13 } }}
          InputProps={{
            sx: { borderRadius: '10px' },
            startAdornment: (
              <InputAdornment position="start">
                <span style={{ fontSize: '13px' }}>&#8377;</span>
              </InputAdornment>
            ),
          }}
          style={{
            flex: 1,
            ...theme.fontConfig.regular,
            width: '80%',
          }}
        />
        <TextField
          id="outlined-multiline-static"
          variant="outlined"
          label="Note"
          multiline
          rows={3}
          placeholder="Enter message"
          name={'note'}
          inputProps={{
            style: { fontSize: 13 },
            maxLength: 250,
          }}
          InputLabelProps={{ style: { fontSize: 13 } }}
          InputProps={{
            sx: { borderRadius: '10px' },
          }}
          style={{
            flex: 1,
            ...theme.fontConfig.regular,
            width: '80%',
          }}
        />
      </div>
    </div>
  );
};
