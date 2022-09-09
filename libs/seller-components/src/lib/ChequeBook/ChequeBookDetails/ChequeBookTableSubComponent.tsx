import React, { useMemo } from 'react';
//Todo
import {
  useTable,
  useFilters,
  usePagination,
  useSortBy,
  useRowSelect,
  useExpanded,
} from 'react-table';
//Todo
import { Table, Pagination, Container, Row, Col } from 'react-bootstrap';
import './style.css';
import { useLinkTo, useTheme } from '@react-navigation/native';
import { Text, View, Dimensions } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import moment from 'moment';
const windowWidth = Dimensions.get('window').width;

function ChequeBookSubComponent({ data, columns }) {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const styles = EStyleSheet.create({
    imageStyle: {
      width: 48,
      height: 48,
      borderRadius: 24,
      marginRight: 10,
      alignItems: 'center',
      justifyContent: 'center',
    },
    headerRows: {
      height: 40,
      justifyContent: 'center',
      borderBottomWidth: 2,
      borderBottomColor: '#292933',
      paddingBottom: 16,
      paddingTop: 16,
      marginRight: -4,
    },
    rowStyle: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    statusView: {
      borderColor: 'red',
      borderRadius: 4,
      width: 62,
    },
    status: {
      alignSelf: 'center',
      lineHeight: 22,
      fontSize: '10rem',
      letterSpacing: '1rem',
      textTransform: 'uppercase',
    },
  });

  const defaultColumn = React.useMemo(() => ({}), []);

  // Use the state and functions returned from useTable to build your UI
  const {
    getTableBodyProps,
    headerGroups,
    rows,
    prepareRow,
    visibleColumns,
    state: {},
  } = useTable(
    {
      columns,
      data,
      defaultColumn,
    },
    useFilters,
    useSortBy,
    useExpanded
  );

  const RenderRow = React.useCallback(
    ({ index, style }) => {
      const row = rows[index];
      console.log(row, 'RRROOW');
      prepareRow(row);
      return (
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
                  paddingTop: 8,
                  paddingBottom: 8,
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
      );
    },
    [prepareRow, rows]
  );

  // Render the UI for your table
  return (
    <div
      className="tablediv"
      style={{
        backgroundColor: '#21222B',
        borderTopColor: '#9295A5',
        borderTopStyle: 'solid',
        borderTopWidth: '1px',
        paddingBottom: '20px',
        marginTop: '-6px',
      }}
    >
      <Table
        // className="flex-table"
        borderless
        // responsive
        style={{
          display: 'flex',
          flexDirection: 'column',
          overflowY: 'scroll',
          overflowX: 'hidden',
          width: '100%',
        }}
      >
        <thead className="theadBorder" style={{ marginLeft: '11px' }}>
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
          {rows.map((row, i) => {
            return RenderRow({
              index: i,
              style: {
                backgroundColor: '#21222b',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                width: '100%',
                borderRadius: '3px',
                paddingLeft: '13.4px',
              },
            });
          })}
        </tbody>
      </Table>
    </div>
  );
}

export default ChequeBookSubComponent;
