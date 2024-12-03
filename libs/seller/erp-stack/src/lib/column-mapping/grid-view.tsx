import React from 'react';
import Spreadsheet, { CellComponent } from 'react-spreadsheet';

interface ERPGridViewProps {
  columnData: string[];
  rowData: string[][];
  headerColumnData?: string[];
}

export const ERPGridView: React.FC<ERPGridViewProps> = ({
  columnData,
  rowData,
  headerColumnData,
}) => {
  const headerCols = headerColumnData?.map((i) => {
    return { value: i };
  });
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
  const data = [headerCols ?? [], cols, ...(rows ?? [])];

  // const BoldFirstRowCell: CellComponent<{ value: string }> = ({
  //   row,
  //   data,
  // }) => {
  //   const isFirstRow = row === 0; // Check if the row is the first row
  //   return (
  //     <div
  //       style={{
  //         fontWeight: isFirstRow ? 'bold' : 'normal', // Apply bold styling to the first row
  //       }}
  //     >
  //       {data?.value}
  //     </div>
  //   );
  // };

  return (
    <Spreadsheet
      data={data}
      className="comms-font-size-regular erp-grid-view"
      // Cell={BoldFirstRowCell}
    />
  );
};
