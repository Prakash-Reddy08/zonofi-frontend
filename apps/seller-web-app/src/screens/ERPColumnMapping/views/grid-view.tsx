import React from 'react';
import Spreadsheet from 'react-spreadsheet';

interface ERPGridViewProps {
  columnData: string[];
  rowData: string[][];
}

export const ERPGridView: React.FC<ERPGridViewProps> = ({
  columnData,
  rowData,
}) => {
  const cols = columnData?.map((i) => {
    return { value: i };
  });
  const rows = rowData?.map((i) => {
    return i?.map((j) => {
      return {
        value: j,
      };
    });
  });
  const data = [cols, ...rows ?? []];
  return (
    <Spreadsheet
      data={data}
      className="comms-font-size-regular erp-grid-view"
    />
  );
};
