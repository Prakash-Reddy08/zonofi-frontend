import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTable, useSortBy, HeaderGroup } from 'react-table';
import { DashboardColors } from '../../colors';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import { Table } from 'react-bootstrap';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useNavigation } from '@react-navigation/native';

const TableData = ({
  Columns,
  data,
  viewId,
  total,
  isLoading,
  date,
  selectedId,
}) => {
  const MemomizedColumns = useMemo(() => Columns, []);

  const { getTableProps, headerGroups, rows, prepareRow } = useTable({
    columns: MemomizedColumns,
    data: data,
  });

  const navigation = useNavigation();

  const navigateViewAllPage = (screen: string) => {
    //@ts-ignore
    navigation.navigate('daybook', {
      screen: screen,
      params: {
        selectedId: selectedId,
        startDate: date.startDate,
        endDate: date.endDate,
      },
    });
  };

  const getTableHeaders = (columnId: string, column: HeaderGroup<object>) => {
    return (
      <Text style={{ flexDirection: 'row', display: 'flex' }}>
        {column.render('Header')}
      </Text>
    );
  };

  const getTableBody = () => {
    return (
      <tbody
        style={{
          overflowY: 'auto',
          overflowX: 'hidden',
          display: 'center',
          justifyContent: 'center',
          marginBottom: total > 5 ? '1.5rem' : 0,
          height: '15rem',
        }}
      >
        {rows.map((row, i) => {
          prepareRow(row);
          return (
            <tr
              {...row.getRowProps()}
              style={{
                borderBottom: 'none',
                justifyContent: 'center',
                alignItems: 'center',
                width: '100%',
                height: '2.5rem',
                display: 'flex',
              }}
            >
              {row.cells.map((cell) => {
                return (
                  <td
                    {...cell.getCellProps()}
                    onClick={() => {
                      console.log(row);
                    }}
                    style={{
                      borderBottom: 'none',
                      padding: '16px',
                      paddingRight: '16px',
                      marginRight:
                        (cell.column as any)?.alignment === 'flex-end'
                          ? '8%'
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
    <>
      <Table
        {...getTableProps()}
        style={{
          backgroundColor: 'transparent',
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          height: '100%',
          overflow: 'hidden',
          borderWidth: '2px',
          borderColor: DashboardColors.zonoMidnightGrety,
          borderRadius: '6px',
          borderStyle: 'solid',
          position: 'relative',
        }}
      >
        <thead
          style={{
            borderBottomColor: DashboardColors.zonoMidnightGrety,
            borderBottomWidth: '2px',
            borderBottomStyle: 'solid',
            height: '3rem',
            width: '100%',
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
            >
              {headerGroup.headers.map((column) => (
                <th
                  {...column.getHeaderProps()}
                  style={{
                    borderBottom: 'none',
                    padding: '16px',
                    marginRight:
                      (column as any)?.alignment === 'flex-end' ? '8%' : 0,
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
        {total > 5 && (
          <View style={styles.viewMore}>
            <TouchableOpacity onPress={() => navigateViewAllPage(viewId)}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>
        )}
      </Table>
    </>
  );
};

const styles = EStyleSheet.create({
  viewMore: {
    width: '100%',
    height: '3rem',
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: '10rem',
    paddingRight: '20rem',
    position: 'absolute',
    bottom: 20,
  },
  viewAllText: {
    color: '#87E2BD',
    textDecorationLine: 'underline',
    fontSize: '14rem',
    lineHeight: '16rem',
    fontStyle: 'Fira Sans',
  },
  fileUpload: {
    height: '24rem',
    width: '24rem',
  },
  uploadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
    padding: 10,
    borderRadius: 4,
    backgroundColor: DashboardColors.zonoMidnightSkyBackground,
  },
  uploadText: {
    color: DashboardColors.zonoWhite,
    fontFamily: 'Fira Sans',
    fontSize: 12,
    paddingHorizontal: 10,
  },
  uploadContainer: {
    flex: 1,
    position: 'absolute',
    marginTop: '25vh',
    marginLeft: '38vw',
    zIndex: 9999,
    flexDirection: 'column',
    alignItems: 'center',
  },
  errorText: {
    color: DashboardColors.zonoDarkGrey,
    fontFamily: 'Fira Sans',
    fontSize: 20,
    marginTop: 5,
  },
  loadingStatus: {
    flex: 1,
    position: 'absolute',
    marginTop: '30vh',
    marginLeft: '42vw',
    zIndex: 9999,
  },
  activityIndicator: {
    height: 74,
    alignSelf: 'center',
  },
});

export default TableData;
