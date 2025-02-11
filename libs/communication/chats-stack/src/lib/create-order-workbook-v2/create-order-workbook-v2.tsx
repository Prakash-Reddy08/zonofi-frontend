import React from 'react';
import Spreadsheet from 'react-spreadsheet';
import './create-order-workbook-v2.scss';
import { Autocomplete, TextField } from '@mui/material';

export const CreateOrderWorkbookV2: React.FC = () => {
  const columns = [
    'Product Title',
    'Price',
    'Discount',
    'Qty',
    'Total',
    'Action',
  ];

  const SelectEditor = ({ cell, onChange }) => (
    <Autocomplete
      options={['hello', 'hi', 'wassup']}
      renderInput={(params) => {
        return (
          <TextField
            {...params}
            value={'hi'}
            className="create-order-workbook-table-input"
          />
        );
      }}
    />
  );

  const emptyRow = [
    { value: '', DataEditor: SelectEditor },
    {},
    {},
    {},
    {},
    {},
  ];

  const data = Array(5).fill(emptyRow); // 5 empty rows

  return (
    <div className="create-order-workbook-v2">
      <Spreadsheet
        data={data}
        columnLabels={columns}
        className="create-order-workbook-v2-sheet"
        Table={(props) => {
          return (
            <table
              {...props}
              className="create-order-workbook-v2-table primary-font-regular"
            />
          );
        }}
      />
    </div>
  );
};
