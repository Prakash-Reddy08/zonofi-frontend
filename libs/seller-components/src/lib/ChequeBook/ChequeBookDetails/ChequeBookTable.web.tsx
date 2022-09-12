import React from 'react';
//Todo
import {
  useTable,
  useFilters,
  usePagination,
  useSortBy,
  useExpanded,
} from 'react-table';
//Todo
import { Table, Container, Row, Col } from 'react-bootstrap';
import './style.css';
import ChequeBookSubComponent from './ChequeBookTableSubComponent';

function ChequeBookTable({
  columns,
  subComponentColumns,
  data,
  initialState,
  isFilterOpen,
}) {
  const filterTypes = React.useMemo(
    () => ({
      text: (rows, id, filterValue) => {
        return rows.filter((row) => {
          const rowValue = row.values[id];
          return rowValue !== undefined
            ? String(rowValue)
                .toLowerCase()
                .startsWith(String(filterValue).toLowerCase())
            : true;
        });
      },
    }),
    []
  );

  const defaultColumn = React.useMemo(() => ({}), []);

  // Use the state and functions returned from useTable to build your UI
  const {
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    //@ts-ignore
    page,
    visibleColumns,
  } = useTable(
    {
      columns,
      data,
      defaultColumn,
      //@ts-ignore
      filterTypes,
      initialState,
    },
    useFilters,
    useSortBy,
    useExpanded,
    usePagination
  );

  const RenderRow = React.useCallback(
    ({ index, style }) => {
      const row = rows[index];
      prepareRow(row);
      return (
        <React.Fragment>
          {
            //@ts-ignore
            row.original.chequeAmount &&
            //@ts-ignore
            row.original.clearingTransactions.length ? (
              <tr
                {
                  //@ts-ignore
                  ...row.getToggleRowExpandedProps({
                    style,
                  })
                }
              >
                {row.cells.map((cell) => {
                  return (
                    <td
                      style={{
                        color: 'white',
                        paddingTop: 14,
                        paddingBottom: 14,
                        fontSize: 12,
                        fontFamily: 'regular',
                      }}
                      {...cell.getCellProps()}
                    >
                      {cell.render('Cell')}
                    </td>
                  );
                })}
              </tr>
            ) : (
              <tr
                {...row.getRowProps({
                  style,
                })}
              >
                {row.cells.map((cell) => {
                  return (
                    <td
                      style={{
                        color: 'white',
                        paddingTop: 14,
                        paddingBottom: 14,
                        fontSize: 12,
                        fontFamily: 'regular',
                      }}
                      {...cell.getCellProps()}
                    >
                      {cell.render('Cell')}
                    </td>
                  );
                })}
              </tr>
            )
          }

          {
            //@ts-ignore
            row.isExpanded ? (
              <tr>
                <td colSpan={visibleColumns.length}>
                  {/*
                          Inside it, call our renderRowSubComponent function. In reality,
                          you could pass whatever you want as props to
                          a component like this, including the entire
                          table instance. But for this example, we'll just
                          pass the row
                        */}
                  <div>
                    {
                      <ChequeBookSubComponent
                        //@ts-ignore
                        data={row.original.clearingTransactions}
                        columns={subComponentColumns}
                      />
                    }
                  </div>
                </td>
              </tr>
            ) : null
          }
        </React.Fragment>
      );
    },
    [prepareRow, rows]
  );

  // Render the UI for your table
  return (
    <Container fluid>
      <Row>
        <Col md={12}>
          <div
            className="tablediv"
            style={{
              height: 'calc(100vh - 6.5vw)',
              backgroundColor: 'black',
            }}
          >
            <Table
              className="flex-table"
              borderless
              style={{
                display: 'flex',
                width: '100%',
                overflowY: 'scroll',
                overflowX: 'hidden',
              }}
            >
              <thead
                className="theadBorder"
                style={{
                  borderBottomStyle: 'solid',
                  borderBottomWidth: '2px',
                  borderBottomColor: '#21222B',
                }}
              >
                {headerGroups.map((headerGroup) => (
                  <tr {...headerGroup.getHeaderGroupProps()}>
                    {headerGroup.headers.map((column) => {
                      return <th>{column.render('Header')}</th>;
                    })}
                  </tr>
                ))}
              </thead>
              <tbody
                style={{
                  justifyContent: 'center',
                  alignItems: 'center',
                  overflowX: 'hidden',
                }}
                {...getTableBodyProps()}
              >
                {page.map((row, i) => {
                  return RenderRow({
                    index: i,
                    style: {
                      backgroundColor: '#21222B',
                      justifyContent: 'center',
                      alignItems: 'center',
                      cursor: 'pointer',
                      width: '100%',
                      borderRadius: '3px',
                      marginTop: i === 0 ? '20px' : '5px',
                      marginBottom: '5px',
                    },
                  });
                })}
              </tbody>
            </Table>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default ChequeBookTable;
