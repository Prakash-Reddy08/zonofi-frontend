import React, { useContext, useRef, useState } from 'react';
import { Table } from 'react-bootstrap';
import {
  flexRender,
  getCoreRowModel,
  getExpandedRowModel,
  useReactTable,
} from '@tanstack/react-table';
import { ThemeContext } from '../contexts/ThemeContext';
import './styles.css';
import { useKeyPress } from '../hooks';

export interface RowData {
  subRows: any[];
  index: number;
  id: string;
  getcanExpand: () => boolean;
  depth: number;
  getParentRow: () => any[];
  toggleExpanded: () => void;
  getIsExpanded: () => boolean;
  original: any;
}

const getStylesForExpdableRow = ({
  isExpandable,
  rowDepth,
  currentRowIndex,
  totalSubRowCounts,
}: {
  isExpandable: boolean;
  rowDepth: number;
  currentRowIndex: number;
  totalSubRowCounts: number;
}) => {
  if (!isExpandable && rowDepth !== 1) return {};
  const allStyles = {
    padding: 10,
    borderLeft: '1px solid #DFE0E0',
    borderRight: '1px solid #DFE0E0',
  };

  const topStyles =
    currentRowIndex === 0
      ? {
          borderTopLeftRadius: '4px',
          borderTopRightRadius: '4px',
          borderTop: '1px solid #DFE0E0',
        }
      : {};

  const bottomStyles =
    currentRowIndex === totalSubRowCounts - 1
      ? {
          borderBottomLeftRadius: '4px',
          borderBottomRightRadius: '4px',
          borderBottom: '1px solid #DFE0E0',
        }
      : {};

  return {
    ...allStyles,
    ...topStyles,
    ...bottomStyles,
  };
};

export const AllInclusiveTable = (props: any) => {
  const {
    columns,
    data,
    ExpandableComponent = null,
    isExpandable = false,
    wrapperClassName,
  } = props;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tableInstance = useReactTable({
    columns,
    data,
    initialState: {
      expanded: true,
    },
    getSubRows: (row: RowData) => row.subRows,
    getCoreRowModel: getCoreRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    autoResetExpanded: false,
  });
  const containerRef = useRef<any>(null);
  const listItemRefs = useRef<any[]>([]);
  const [currentActiveIndex, setCurrentActiveIndex] = useState(0);
  useKeyPress(
    ['ArrowUp', 'ArrowDown', 'Enter', 'Backspace'],
    (event: KeyboardEvent) => {
      const container = containerRef.current;

      if (container) {
        let newCurrentIndex = currentActiveIndex;

        if (event.code === 'ArrowUp') {
          if (currentActiveIndex !== 0) {
            newCurrentIndex = Math.max(currentActiveIndex - 1, 0);
            scrollToItem(newCurrentIndex);
          }
        } else if (event.code === 'ArrowDown') {
          newCurrentIndex = Math.min(
            currentActiveIndex + 1,
            (data?.length ?? 0) - 1
          );
          scrollToItem(newCurrentIndex);
        }
        setCurrentActiveIndex(newCurrentIndex);
      }
    }
  );

  const scrollToItem = (index: number) => {
    const listItemRef = listItemRefs.current[index];
    if (listItemRef) {
      if (containerRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const itemRect = listItemRef.getBoundingClientRect();

        const itemTop = itemRect.top - containerRect.top;
        const itemBottom = itemRect.bottom - containerRect.top;
        const containerHeight = containerRef.current.clientHeight;

        if (itemTop < 0) {
          containerRef.current.scrollTop += itemTop;
        } else if (itemBottom > containerHeight) {
          containerRef.current.scrollTop += itemBottom - containerHeight;
        }
      }
    }
  };

  return (
    <div
      style={{
        height: '100%',
        width: isExpandable ? '96%' : '100%',
        marginLeft: isExpandable && '2%',
        overflow: 'auto',
      }}
      className={wrapperClassName}
      ref={containerRef}
    >
      <Table
        className="generic-table"
        style={{
          borderSpacing: 0,
          width: '100%',
          ...(isExpandable ? { borderCollapse: 'collapse' } : {}),
        }}
      >
        <thead
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 99,
            backgroundColor: theme.dropDown.background,
          }}
        >
          {tableInstance.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header, index) => (
                <th
                  key={header.id}
                  style={{
                    textAlign: 'left',
                    paddingLeft: 12,
                    borderTop: `2px solid ${theme.table.highlight}`,
                    borderBottom: `2px solid ${theme.table.highlight}`,
                    minWidth: 100,
                    backgroundColor: theme.dropDown.background,
                  }}
                >
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {tableInstance.getRowModel().rows.map((row, index) => {
            const evenRow = index % 2 === 0;
            const isSelected = currentActiveIndex === index;
            return row.getCanExpand() ? (
              <tr key={row.id}>
                <td>
                  <ExpandableComponent row={row} />
                </td>
              </tr>
            ) : (
              <tr
                key={row.id}
                style={{
                  backgroundColor: isSelected
                    ? '#E1F9DC'
                    : evenRow
                    ? 'transparent'
                    : theme.table.secondRow,
                  ...getStylesForExpdableRow({
                    isExpandable,
                    rowDepth: row.depth,
                    currentRowIndex: row.index,
                    totalSubRowCounts: row.getParentRow()?.subRows.length || 0,
                  }),
                }}
                ref={(ref) => (listItemRefs.current[index] = ref)}
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    style={{
                      textAlign: 'left',
                      paddingLeft: 12,
                      // backgroundColor: evenRow
                      //   ? theme.dropDown.background
                      //   : theme.table.secondRow,
                      borderColor: isSelected ? '#689C4980' : 'transparent',
                    }}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </Table>
    </div>
  );
};

export default AllInclusiveTable;
