import React from 'react';
import { View, Dimensions } from 'react-native';
import { useTable, useFilters } from 'react-table';
// import 'rc-datepicker/lib/style.css';
import NoImports from './NoImports';
import { Table } from 'react-bootstrap';

const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;

const ReactTable = ({
  columns,
  data,
  hasNextPage,
  isNextPageLoading,
  loadNextPage,
  isGSTCredentialProvided,
  handleUpload,
  tableBodyRef,
}) => {
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable(
      {
        columns,
        data,
      },
      useFilters
    );

  const itemCount = hasNextPage ? data.length + 1 : data.length;
  const loadMoreItems = isNextPageLoading ? () => {} : loadNextPage;
  const isItemLoaded = (index) => !hasNextPage || index < data.length;

  const RenderRow = React.useCallback(
    ({ index, style }) => {
      const row = rows[index];
      prepareRow(row);
      return (
        <tr
          {...row.getRowProps({
            style,
          })}
        >
          {row.cells.map((cell) => {
            return <td {...cell.getCellProps()}>{cell.render('Cell')}</td>;
          })}
        </tr>
      );
    },
    [prepareRow, rows]
  );

  const getItemSize = (index) => {
    console.log('index', rows[index]);
    let rowHeight;
    //@ts-ignore
    if (rows[index].original.description) {
      //@ts-ignore
      rowHeight = 30 + rows[index].original.description.length * 20;
    } else {
      rowHeight = 70;
    }
    return rowHeight;
  };

  return (
    <>
      <Table
        {...getTableProps()}
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
        }}
      >
        <th className="th">
          {headerGroups.map((headerGroup) => (
            <tr
              className="tr"
              {...headerGroup.getHeaderGroupProps()}
              style={{ display: 'flex' }}
            >
              {headerGroup.headers.map((column) => (
                <th {...column.getHeaderProps()}>
                  {column.render('Header')}

                  <div>
                    {column.id === 'Status' ? column.render('Filter') : null}
                  </div>
                </th>
              ))}
            </tr>
          ))}
        </th>
        <tbody
          ref={tableBodyRef}
          style={{
            overflowY: 'scroll',
            overflowX: 'hidden',
            height: '79%',
            paddingBottom: '10rem',
          }}
        >
          {rows.map((row, index) => {
            prepareRow(row);
            return (
              <tr
                {...row.getRowProps()}
                style={{
                  borderBottom: 'none',
                  justifyContent: 'center',
                  alignItems: 'center',
                  width: '98%',
                  display: 'flex',
                  backgroundColor: index % 2 === 1 ? '#21222b' : '',
                  borderRadius: '6px',
                  marginLeft: '1%',
                }}
              >
                {row.cells.map((cell) => {
                  return (
                    <td
                      {...cell.getCellProps()}
                      style={{
                        borderBottom: 'none',
                        //padding: '16px',
                        // justifyContent: 'flex-start',
                        display: 'flex',
                        flex: 1,
                      }}
                    >
                      {cell.render('Cell')}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </Table>
      {!rows.length && (
        <View style={{ marginTop: 40 }}>
          <NoImports
            //@ts-ignore
            isGSTCredentialProvided={isGSTCredentialProvided}
            handleUpload={handleUpload}
          />
        </View>
      )}
    </>
  );
};

export default ReactTable;
