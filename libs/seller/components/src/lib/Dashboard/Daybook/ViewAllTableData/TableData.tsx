import React, { useContext, useMemo } from 'react';
import { Text, ActivityIndicator, View } from 'react-native';
import { DashboardColors } from '../../colors';
import EStyleSheet from 'react-native-extended-stylesheet';
import { Table } from 'react-bootstrap';
import { useTable, HeaderGroup } from 'react-table';
import { SVGS } from '../../../Assets';
import { useNavigation } from '@react-navigation/native';
import { ThemeContext } from '@zonofi/shared';

const TableData = ({
  Columns,
  data,
  isLoading,
  setSelectState,
  getAllIds,
  selected,
  setSelected,
  selectAllCheckBoxState,
  routeName,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const MemomizedColumns = useMemo(() => Columns, []);
  const { getTableProps, headerGroups, rows, prepareRow } = useTable({
    columns: MemomizedColumns,
    data: data,
  });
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
    } else {
      //@ts-ignore
      navigation.navigate('payments', {
        screen: 'details',
        params: {
          id: id,
          inviteId: inviteId,
        },
      });
    }
  };

  const getTableHeaders = (columnId: string, column: HeaderGroup<object>) => {
    return (
      <View style={styles.flexAlignCenter}>
        {columnId === 'dueDate' && (
          <View style={styles.flextTenStart}>
            {selectAllCheckBoxState ? (
              <img src={SVGS.CheckBoxGreenSVG} />
            ) : (
              <img src={SVGS.CheckBox} />
            )}
          </View>
        )}
        <View style={columnId === 'dueDate' && styles.flextNinetyStart}>
          <Text style={{ flexDirection: 'row', display: 'flex' }}>
            {column.render('Header')}
          </Text>
        </View>
      </View>
    );
  };

  const handleCheckBoxSelection = (selectedRow) => {
    setSelectState((state) => {
      return state.map((item) => {
        return item.value === selectedRow.id
          ? { ...item, selected: !item.selected }
          : item;
      });
    });
  };

  const getTableBody = () => {
    return (
      <tbody
        style={{
          overflowY: 'scroll',
          overflowX: 'hidden',
          display: 'block',
          justifyContent: 'center',
        }}
      >
        {rows.map((row, i) => {
          prepareRow(row);
          return (
            <tr
              {...row.getRowProps()}
              onClick={() => {
                // routeName === 'collection' &&
                //   navigateRecordDetailPage(
                //     row.original['id'],
                //     row.original['inviteId']
                //   );
              }}
              style={{
                borderBottom: 'none',
                borderRadius: 6,
                justifyContent: 'center',
                alignItems: 'center',
                width: '98%',
                padding: 3,
                display: 'flex',
                backgroundColor: i % 2 === 1 ? theme.table.secondRow : '',
                marginLeft: '1%',
                cursor: routeName === 'collection' ? 'pointer' : 'default',
              }}
            >
              {row.cells.map((cell) => {
                return (
                  <td
                    {...cell.getCellProps()}
                    onClick={() => {
                      handleCheckBoxSelection(row?.original);
                    }}
                    style={{
                      borderBottom: 'none',
                      padding: '16px',
                      marginRight:
                        (cell.column as any)?.alignment === 'flex-end'
                          ? '1%'
                          : 0,
                      display: 'flex',
                      justifyContent:
                        (cell.column as any)?.alignment ?? 'center',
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
    );
  };
  return (
    <Table
      {...getTableProps()}
      style={{
        backgroundColor: 'transparent',
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
      }}
    >
      <thead
        style={{
          borderTopColor: theme.table.highlight,
          borderTopWidth: '2px',
          borderTopStyle: 'solid',
          borderBottomColor: theme.table.highlight,
          borderBottomWidth: '2px',
          borderBottomStyle: 'solid',
          height: '3.5rem',
          width: '98%',
          marginLeft: '1%',
        }}
      >
        {headerGroups.map((headerGroup) => (
          <tr
            {...headerGroup.getHeaderGroupProps()}
            style={{
              justifyContent: 'center',
              alignItems: 'center',
              width: '100%',
              display: 'flex',
              height: '100%',
            }}
            onClick={() => {
              getAllIds(!selected);
              setSelected(!selected);
            }}
          >
            {headerGroup.headers.map((column) => (
              <th
                {...column.getHeaderProps()}
                style={{
                  borderBottom: 'none',
                  padding: '16px',
                  marginRight:
                    (column as any)?.alignment === 'flex-end' ? '1%' : 0,
                  display: 'flex',
                  justifyContent: (column as any)?.alignment ?? 'center',
                  flex: 1,
                }}
              >
                {getTableHeaders(column.id, column)}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      {isLoading ? (
        <ActivityIndicator
          color={DashboardColors.zonoDarkGrey}
          size={'large'}
          style={{
            height: '9.25vh',
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        />
      ) : (
        getTableBody()
      )}
    </Table>
  );
};

const styles = EStyleSheet.create({
  flextTenStart: {
    width: '18px',
    display: 'flex',
    justifyContent: 'center',
    marginRight: 2,
  },
  flextNinetyStart: {
    width: '90%',
    display: 'flex',
    justifyContent: 'center',
  },
  flexAlignCenter: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default TableData;
