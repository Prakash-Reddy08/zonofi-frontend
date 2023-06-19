import React, { useContext, useState } from 'react';
import { useExpanded, useTable } from 'react-table';
import { Table } from 'react-bootstrap';
import { ThemeContext } from '../contexts/ThemeContext';


const getRowStyle = ({
  isExpandable,
  rowDepth,
  currentRowIndex,
  totalSubRowCounts,
}) => {
  if (!isExpandable && rowDepth !== 1) return {};

  return {
    padding: 10,
    borderTopLeftRadius: currentRowIndex === 0 && '4px',
    borderTopRightRadius: currentRowIndex === 0 && '4px',
    borderBottomLeftRadius: currentRowIndex === totalSubRowCounts - 1 && '4px',
    borderBottomRightRadius: currentRowIndex === totalSubRowCounts - 1 && '4px',
    borderLeft: '1px solid #DFE0E0',
    borderRight: '1px solid #DFE0E0',
    borderTop: currentRowIndex === 0 && '1px solid #DFE0E0',
    borderBottom:
      currentRowIndex === totalSubRowCounts - 1 && '1px solid #DFE0E0',
    width: '98%',
    marginLeft: 15,
  };
};

export const ReactTable = (props: any) => {
  const {
    columns,
    data,
    padding,
    bordered = false,
    tableStyle = {},
    headerStyle = {},
    bodyStyle = {},
    headerRowStyle = {},
    overrideStyles = {},
    isExpandable = false,
    ExpandableComponent = null,
  } = props;
  const [hoveredItemId, setHoveredItemId] = useState('');
  const [hoveredBorderItemId, setHoveredBorderItemId] = useState('');
  const currentTheme = useContext(ThemeContext);
  const {tbodyStyles = {} } = overrideStyles;
  const { theme } = currentTheme;
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable(
      {
        columns,
        data,
      },
      isExpandable && useExpanded
    );
  // Table Degine: 'SPECIAL'
  // Render the UI for your table
  return (
    <Table
      className="flex-table"
      style={{
        // marginTop: props.margin ? 20 : 0,
        marginLeft: '0%',
        marginRight: '0%',
        zIndex: -1,
        ...tableStyle
      }}
      bordered = {bordered ? bordered : false}
      borderless = {!bordered}
      {...getTableProps()}
    >
      <thead
        style={{
          // width: '98.5%',
          width: '100%',
          paddingRight: 10,
          paddingLeft: 10,
          ...headerStyle
        }}
      >
        <div
          style={{
            borderWidth: 0.2,
            borderColor: theme.table.highlight,
            // marginTop: 10,
            backgroundColor: theme.table.highlight,
            borderStyle: 'solid',
          }}
        />

        {headerGroups.map((headerGroup) => (
          <tr {...headerGroup.getHeaderGroupProps()}
            style={{
              ...headerRowStyle
            }}>
            {headerGroup.headers.map((column) => (
              <th {...column.getHeaderProps({
                  style: {
                    minWidth: column?.minWidth,
                    maxWidth: column?.maxWidth,
                    width: column?.width,
                  },
                })}>{column.render('Header')}</th>
            ))}
          </tr>
        ))}
        <div
          style={{
            borderWidth: 0.2,
            borderColor: theme.table.highlight,
            // marginTop: props.margin ? 10 : 0,
            backgroundColor: theme.table.highlight,
            borderStyle: 'solid',
          }}
        />
      </thead>

      <tbody
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          overflowY: 'scroll',
          overflowX: 'hidden',
          width: '100%',
          // width: '99%',
          paddingRight: 10,
          paddingLeft: 10,
          marginBottom: 10,
          ...bodyStyle,
          ...tbodyStyles
        }}
        {...getTableBodyProps()}
      >
        {rows.map((row, i) => {
          const evenRow = i % 2 === 0;
          //@ts-ignore
          const rowId = row.original.id;
          prepareRow(row);
          // @ts-ignore
          return row.canExpand && ExpandableComponent ? (
            <tr>
              <td style={{ width: '100%' }}>
                <ExpandableComponent row={row} />
              </td>
            </tr>
          ) : (
            <tr
              style={{
                backgroundColor:
                  hoveredItemId === rowId
                    ? theme.table.firstRow
                    : evenRow
                    ? 'transparent'
                    : theme.table.secondRow,
                // : '#21222B',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                // width: '98%',
                borderRadius: '6px',
                position: 'relative',
                border:
                  hoveredBorderItemId === rowId
                    ? '1px solid #00C17F'
                    : '1px solid rgba(0, 0, 0, 0)',
                ...getRowStyle({
                  isExpandable,
                  // @ts-ignore
                  rowDepth: row.depth,
                  currentRowIndex: row.index,
                  // @ts-ignore
                  totalSubRowCounts: row.original.commonSkuCount,
                }),
              }}
              {...row.getRowProps()}
              onClick={() =>
                props.isSummary
                  ? //@ts-ignore
                    props.navigation(row.original.id, row.original.inviteId)
                  : //@ts-ignore
                    props.navigation(row.original.id)
              }
              // onMouseEnter={() => {
              //   //@ts-ignore
              //   const id = row.original.id;
              //   props.rowBorder && setHoveredItemId(id);
              //   props.rowBorder && setHoveredBorderItemId(id);
              // }}
              // onMouseLeave={() => {
              //   //@ts-ignore

              //   const id = row.original.id;
              //   if (hoveredItemId === id) {
              //     setHoveredItemId('');
              //   }
              //   if (hoveredBorderItemId === id) {
              //     props.rowBorder && setHoveredBorderItemId('');
              //   }
              // }}
            >
              {row.cells.map((cell) => {
                return (
                  <td
                    style={{
                      // color: 'white',
                      color: theme.text.primary,
                      justifyContent: 'center',
                      alignItems: 'center',
                      paddingTop: padding,
                      paddingBottom: padding,
                    }}
                    {...cell.getCellProps({
                      style: {
                        minWidth: cell?.column?.minWidth,
                        maxWidth: cell?.column?.maxWidth,
                        width: cell?.column?.width,
                      },
                    })}
                    onClick={(e) =>
                      props.excludeColumnIds?.includes(cell.column.id) &&
                      e.stopPropagation()
                    }
                  >
                    {cell.render('Cell')}
                  </td>
                );
              })}
            </tr>
          );
        })}
        {props.isCustomer && (
          <div
            style={{
              height: '16%',
            }}
          />
        )}
      </tbody>
    </Table>
  );
};
