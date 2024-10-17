import React from 'react'
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import Box from '@mui/material/Box';
import './mui-table.scss'

interface MuiTableProps {

}


export const MuiTable:React.FC<MuiTableProps> = ({

}) => {

  const mainRows = []

  const getCellClass = (params) => {
    if (params.id === lastRow.id) {
      return 'sticky-footer-cell';
    }
    return params.id % 2 === 0 ? 'alternate-row-white' : 'alternate-row-gray';
  };

   return (

    <Box className="report_main_table" sx={{ display: 'flex', width: '100%' }}>
      <Box  sx={{ flex: 1, width: '100%' }}>
        <DataGrid
          rows={mainRows}
          columns={columns}
          getRowClassName={(params) =>
            params.indexRelativeToCurrentPage === mainRows.length - 1 ? 'table-sticky-footer' : ''
          }
          getCellClassName={getCellClass}
          rowHeight={50}
          sx={{
            '& .MuiDataGrid-footerContainer': {
              display: 'none',
            },

          }}
        />
        {/* {lastRow && columns.length > 1 && (
          <Box className="table-sticky-footer" sx={{
            width: '100%',
            overflowX: 'auto',
           }}>
            {columns.map((column) => (
              <Box key={column.field} className="sticky-footer-cell"  sx={{ padding: '16px', flex: 1, minWidth: column.width || 150, }}>
                {lastRow[column.field]}
              </Box>
            ))}
          </Box>
        )} */}
      </Box>
    </Box>
   )
}
