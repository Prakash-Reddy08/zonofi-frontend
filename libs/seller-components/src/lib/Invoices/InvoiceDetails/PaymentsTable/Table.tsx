import React, { useMemo } from 'react';
//Todo
import { useTable } from 'react-table';
import { Columns } from './Data';
import { Colors } from '../../colors';
import { View, Text } from 'react-native';
import _ from 'lodash';
//Todo
import { Table } from 'react-bootstrap';
import EStyleSheet from 'react-native-extended-stylesheet';
//Todo
import { RFPercentage } from 'react-native-responsive-fontsize';

interface PaymentsTableProps {
  data: any[];
  inviteId: string;
}

const PaymentsTable: React.FC<PaymentsTableProps> = ({ data, inviteId }) => {
  const MemomizedColumns = useMemo(() => Columns(inviteId), []);

  const { getTableProps, headerGroups, rows, prepareRow } = useTable({
    columns: MemomizedColumns,
    data: data,
  });

  return (
    <>
      <View style={styles.mainHeader}>
        <Text style={styles.mainHeaderText}>Payment History</Text>
      </View>
      <Table
        {...getTableProps()}
        style={{
          backgroundColor: Colors.zonoBlackishShade,
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '45%',
        }}
      >
        <thead
          style={{
            borderTopColor: Colors.zonoMidnightGrety,
            borderTopWidth: '2px',
            borderTopStyle: 'solid',
            borderBottomColor: Colors.zonoMidnightGrety,
            borderBottomWidth: '2px',
            borderBottomStyle: 'solid',
            borderColor: Colors.zonoMidnightGrety,
            height: '3rem',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            width: '98%',
            marginLeft: '1%',
          }}
        >
          {headerGroups.map((headerGroup) => (
            <tr
              {...headerGroup.getHeaderGroupProps()}
              style={{
                alignItems: 'center',
                width: '100%',
                display: 'flex',
              }}
            >
              {headerGroup.headers.map((column) => (
                <th
                  {...column.getHeaderProps()}
                  style={{
                    padding: '16px',
                    display: 'flex',
                    flex: 1,
                    justifyContent: (column as any)?.alignment ?? 'flex-start',
                  }}
                >
                  {column.render('Header')}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody
          style={{
            overflowY: 'scroll',
            display: 'block',
            overflowX: 'hidden',
            height: '84%',
          }}
        >
          {rows.map((row, index) => {
            prepareRow(row);
            return (
              <tr
                {...row.getRowProps()}
                style={{
                  borderBottom: 'none',
                  height: '3.5rem',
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
                        padding: '16px',
                        justifyContent:
                          (cell.column as any)?.alignment ?? 'flex-start',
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
    </>
  );
};

const styles = EStyleSheet.create({
  mainHeader: {
    justifyContent: 'flex-start',
    width: '100%',
    marginLeft: '1.3%',
    marginTop: '1.2%',
    marginBottom: '1%',
  },
  mainHeaderText: {
    color: '#FFFFFF',
    opacity: 1,
    fontSize: RFPercentage(1.55),
    fontFamily: 'Fira Sans',
    fontWeight: 600,
  },
});

export default PaymentsTable;
