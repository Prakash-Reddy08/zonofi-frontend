import React, { useState } from 'react';
import { useTable, useFilters, usePagination, useSortBy } from 'react-table';
import { Table, Container, Row, Col } from 'react-bootstrap';
import { View } from 'react-native';

function CustomerListTable({ columns, data, initialState }) {
  const [hoveredItemId, setHoveredItemId] = useState('');
  const filterTypes = React.useMemo(
    () => ({
      // Add a new fuzzyTextFilterFn filter type.
      // fuzzyText: fuzzyTextFilterFn,
      // Or, override the default text filter to use
      // "startWith"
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

  const defaultColumn = React.useMemo(
    () => ({
      // Let's set up our default Filter UI
      // Filter: DefaultColumnFilter,
    }),
    []
  );

  // Use the state and functions returned from useTable to build your UI
  //@ts-ignore
  //Todo
  const { getTableBodyProps, headerGroups, rows, prepareRow, page } = useTable(
    {
      columns,
      data,
      //@ts-ignore
      //Todo

      defaultColumn, // Be sure to pass the defaultColumn option
      //@ts-ignore
      //Todo

      filterTypes,
      initialState,
      // initialState: { pageIndex: 2, pageSize: 20 },
    },
    useFilters,
    useSortBy,
    usePagination
  );

  const RenderRow = React.useCallback(
    ({ index, style }) => {
      const row = rows[index];
      prepareRow(row);
      return (
        <tr
          {...row.getRowProps({
            // onClick: (e) => {
            //   onClickOrderItem(row?.original?.id);
            // },
            style,
          })}
          onMouseEnter={() => {
            //@ts-ignore
            setHoveredItemId(row.original.id);
          }}
          onMouseLeave={() => {
            //@ts-ignore

            if (hoveredItemId === row.original.id) {
              setHoveredItemId('');
            }
          }}
        >
          {row.cells.map((cell) => {
            return (
              <td
                style={{
                  color: 'white',
                  justifyContent: 'center',
                  alignItems: 'center',
                  paddingTop: 15,
                  paddingBottom: 15,
                }}
                {...cell.getCellProps()}
              >
                {cell.render('Cell')}
              </td>
            );
          })}
        </tr>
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
              height: 'calc(105vh - 140px)',
              marginTop: 20,
            }}
          >
            <Table className="flex-table" borderless>
              <thead>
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
                  let evenRow = i % 2 === 0;
                  let rowId = row.original.id;
                  return RenderRow({
                    index: i,
                    style: {
                      backgroundColor:
                        hoveredItemId === rowId
                          ? '#2E2E34'
                          : evenRow
                          ? null
                          : '#21222b',
                      justifyContent: 'center',
                      alignItems: 'center',
                      cursor: 'pointer',
                      width: '100%',
                      borderRadius: '6px',
                    },
                  });
                })}
                <View
                  style={{
                    height: '16%',
                  }}
                ></View>
              </tbody>
            </Table>
          </div>
        </Col>
      </Row>
    </Container>
  );
}

export default CustomerListTable;
