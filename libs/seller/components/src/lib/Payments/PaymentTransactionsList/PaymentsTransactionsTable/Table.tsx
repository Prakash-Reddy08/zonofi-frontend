import React, { useContext, useMemo, useState } from 'react';
//todo
import { useTable } from 'react-table';
import { Columns } from './Data';
//todo
import { Table } from 'react-bootstrap';
import { useNavigation } from '@react-navigation/native';
import { PaymentsTransactionsEntity } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';

interface PaymentsTransactionsTableProps {
  loadingStatus: {
    loading: boolean;
    error: string;
  };
  tableData: PaymentsTransactionsEntity[];
  tBodyRef: any;
}

const PaymentsTransactionsTable: React.FC<PaymentsTransactionsTableProps> = ({
  loadingStatus,
  tableData,
  tBodyRef,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const MemomizedColumns = useMemo(() => Columns(theme), [theme]);

  const { getTableProps, headerGroups, rows, prepareRow } = useTable({
    columns: MemomizedColumns,
    data: tableData ?? [],
  });
  const [hoveredItemId, setHoveredItemId] = useState('');
  const navigation = useNavigation();
  const navigateRecordDetailPage = (id: string, inviteId: string) => {
    navigation.reset({
      //@ts-ignore
      routes: [{ name: 'payments' }],
    });
    if (id) {
      //@ts-ignore
      navigation.navigate('payments', {
        screen: 'details',
        params: {
          id: id,
          inviteId: inviteId,
        },
      });
      // navigation.navigate('details', {
      //   id: id,
      //   inviteId: inviteId,
      // });
    } else {
      //@ts-ignore
      navigation.navigate('payments', {
        screen: 'details',
        params: {
          id: id,
          inviteId: inviteId,
        },
      });
      // navigation.navigate('records', {
      //   inviteId: inviteId,
      // });
    }
  };

  return (
    <Table
      {...getTableProps()}
      style={{
        backgroundColor: theme.table.linearGradient.primary,
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
      }}
    >
      <thead
        style={{
          borderTopColor: 'transparent',
          // borderTopWidth: '2px',
          borderTopStyle: 'solid',
          borderBottomColor: theme.table.highlight,
          borderBottomWidth: '2px',
          borderBottomStyle: 'solid',
          // borderColor: theme.table.highlight,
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
        ref={tBodyRef}
        style={{
          overflowY: 'scroll',
          display: 'block',
          overflowX: 'hidden',
        }}
      >
        {rows.map((row, index) => {
          prepareRow(row);
          return (
            <tr
              {...row.getRowProps()}
              onClick={() => {
                navigateRecordDetailPage(
                  row.original.id,
                  row.original.inviteId
                );
              }}
              onMouseEnter={() => {
                setHoveredItemId(row.original.id);
              }}
              onMouseLeave={() => {
                if (hoveredItemId === row.original.id) {
                  setHoveredItemId('');
                }
              }}
              style={{
                borderBottom: 'none',
                height: '3.5rem',
                justifyContent: 'center',
                alignItems: 'center',
                width: '98%',
                display: 'flex',
                cursor: 'pointer',
                backgroundColor:
                  hoveredItemId === row.original.id
                    ? theme.table.firstRow
                    : index % 2 === 1
                      ? theme.table.secondRow
                      : '',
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
  );
};

export default PaymentsTransactionsTable;
