import React, { useMemo, useEffect, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ColDef, ICellRendererParams, ModuleRegistry } from 'ag-grid-community';
import { AllCommunityModule } from 'ag-grid-community';

import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import './ag-grid-table.scss';

// Register all community modules
ModuleRegistry.registerModules([AllCommunityModule]);

interface ColumnConfig {
  name: string;
  field?: string;
  isComponent?: boolean;
  alignment?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-between'
    | 'space-around'
    | 'space-evenly';
  isVisible?: boolean;
  color?: string;
  headerColor?: string;
  headerFontSize?: number;
}

interface AgGridTableProps {
  columnConfig: Record<string, ColumnConfig>;
  data: any[];
  groupRows?: boolean;
  columnType?: string;
}

const ReactCellRenderer: React.FC<ICellRendererParams> = (params) => {
  const value = params.value;
  if (React.isValidElement(value)) {
    return <>{value}</>;
  }
  return <span>{value ?? '-'}</span>;
};

const CustomGroupRenderer: React.FC<ICellRendererParams> = (params) => {
  if (params.node.group) {
    return (
      <div className="custom-group-cell">
        <span className="group-toggle">{params.node.expanded ? '▼' : '▶'}</span>
        <span className="group-label">{params.value}</span>
        <span className="group-count">
          ({params.node.allChildrenCount} Customers)
        </span>
      </div>
    );
  }
  return <>{params.value}</>;
};

export const AgGridTable: React.FC<AgGridTableProps> = ({
  columnConfig,
  data,
  groupRows = false,
  columnType,
}) => {
  const gridRef = useRef<AgGridReact>(null);

  const columnDefs: ColDef[] = useMemo(() => {
    return Object.entries(columnConfig)
      .filter(([_, config]) => config.isVisible !== false)
      .map(([key, config]) => {
        const isGroupColumn = groupRows && columnType === key;
        console.log('isGroupColumn', isGroupColumn);
        const colDef: ColDef = {
          headerName: config.name,
          field: key,
          flex: 1,
          cellStyle: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: config.alignment ?? 'flex-start',
            color: config.color ?? 'inherit',
          },
          headerClass: 'ag-custom-header',
          sortable: true,
          resizable: true,
          filter: true,
          enableRowGroup: true,
          cellRenderer: isGroupColumn ? CustomGroupRenderer : ReactCellRenderer,
          pinned: isGroupColumn ? 'left' : undefined,
        };

        if (isGroupColumn) {
          colDef.rowGroup = true;
          colDef.showRowGroup = true;
        }
        return colDef;
      });
  }, [columnConfig, groupRows, columnType]);

  const rowData = useMemo(() => data ?? [], [data]);

  useEffect(() => {
    const resize = () => gridRef.current?.api?.sizeColumnsToFit();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  return (
    <div className="ag-theme-alpine" style={{ width: '100%', height: '100%' }}>
      <AgGridReact
        ref={gridRef}
        columnDefs={columnDefs}
        rowData={rowData}
        animateRows
        groupDisplayType="multipleColumns" // <- enables group column separately
        groupDefaultExpanded={0} // <- collapsed by default
        suppressRowClickSelection
        rowSelection="single"
        enableCellTextSelection
        getRowHeight={() => 56}
        suppressDragLeaveHidesColumns
        defaultColDef={{
          sortable: true,
          resizable: true,
          filter: true,
        }}
        tooltipShowDelay={200}
        tooltipHideDelay={500}
      />
    </div>
  );
};

export default AgGridTable;
