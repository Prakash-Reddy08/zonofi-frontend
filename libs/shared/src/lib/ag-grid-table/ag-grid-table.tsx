import React, { useMemo, useEffect, useRef } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ColDef, ICellRendererParams, ModuleRegistry } from 'ag-grid-community';
import { AllCommunityModule } from 'ag-grid-community';

import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import './ag-grid-table.scss';

// Register community modules once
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

// Renderer: supports JSX or strings
const ReactCellRenderer: React.FC<ICellRendererParams> = (params) => {
  const field = params.colDef.field as string;
  const rawValue = params.data?.[field];
  if (React.isValidElement(rawValue)) return <>{rawValue}</>;
  return <span>{rawValue ?? '-'}</span>;
};

// Custom group renderer (Customer Name column)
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

  // Build column defs dynamically
  const columnDefs: ColDef[] = useMemo(() => {
    return Object.entries(columnConfig)
      .filter(([_, config]) => config.isVisible !== false)
      .map(([key, config]) => {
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
          cellRenderer: ReactCellRenderer,
        };

        // Enable grouping for the selected column
        if (groupRows && columnType === key) {
          colDef.rowGroup = true;
          colDef.cellRenderer = CustomGroupRenderer;
          colDef.showRowGroup = true; // ensures the group column shows
          colDef.hide = false; // keep it visible
          colDef.pinned = 'left'; // always first column
        }

        return colDef;
      });
  }, [columnConfig, groupRows, columnType]);

  const rowData = useMemo(() => data ?? [], [data]);

  // Auto-fit on resize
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
        enableCellTextSelection
        suppressDragLeaveHidesColumns
        defaultColDef={{
          sortable: true,
          resizable: true,
          filter: true,
        }}
        groupDisplayType="groupRows"
        groupDefaultExpanded={0} // collapsed by default
      />
    </div>
  );
};

export default AgGridTable;
