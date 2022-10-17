import React, { useState } from 'react';
import {
  View,
  Text,
  Dimensions,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useTable } from 'react-table';
import { FixedSizeList } from 'react-window';
import InfiniteLoader from 'react-window-infinite-loader';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
// import 'rc-datepicker/lib/style.css';

import NoInvoices from './NoInvoices';

const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;

console.log('32432432', height);

const dataList = [
  { name: 'Success', status: 'U' },
  { name: 'Fail', status: 'F' },
  { name: 'Cancel', status: 'C' },
  { name: 'Progress', status: 'P' },
  { name: 'All', status: 'ALL' },
];

const ReactTable = ({
  columns,
  data,
  searchCustomer,
  setSearchCustomer,
  searchInvoiceDate,
  setSearchInvoiceDate,
  searchInvoiceNumber,
  setSearchInvoiceNumber,
  isGSTCredentialProvided,
  deleteAllProgressInvoices,
  handleUpload,
  searchStatus,
  setSearchStatus,
  totalInvoices,
  isSwitchOn,
}) => {
  const { getTableProps, getTableBodyProps, headerGroups, rows, prepareRow } =
    useTable({
      columns,
      data,
    });

  const theme = useTheme();
  const { fonts, colors } = theme;
  const [showDropdown, setShowDropdown] = useState(false);
  // const itemCount = hasNextPage ? data.length + 1 : data.length;

  // const loadMoreItems = isNextPageLoading ? () => {} : loadNextPage;
  // const isItemLoaded = (index) => !hasNextPage || index < data.length;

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

  const renderSearchRow = () => {
    return (
      <View style={styles.searchRow}>
        <View style={styles.searchInputView}>
          <TextInput
            style={[styles.searchCustomer, fonts.regular]}
            onChangeText={setSearchCustomer}
            value={searchCustomer}
            placeholder={'Search Customer'}
            placeholderTextColor="#9295a5"
          />
          <Icon
            type="material"
            style={styles.searchIcon}
            name="search"
            color={'#9295a5'}
            size={20}
          />
        </View>
        <View style={styles.searchInvoiceNumberView}>
          <TextInput
            style={[styles.searchInvoiceNumber, fonts.regular]}
            onChangeText={setSearchInvoiceNumber}
            value={searchInvoiceNumber}
            placeholder={'Search'}
            placeholderTextColor="#9295a5"
          />
          <Icon
            type="material"
            style={styles.searchIcon}
            name="search"
            color={'#9295a5'}
            size={20}
          />
        </View>
        <View style={{ marginTop: 13.5, marginLeft: '18vw' }}>
          <TouchableOpacity
            style={[styles.searchStatusView, { justifyContent: 'center' }]}
            onPress={() => setShowDropdown(true)}
          >
            <Text
              style={[
                fonts.regular,
                {
                  color: '#9295a5',
                  alignItems: 'center',
                  justifyContent: 'center',
                },
              ]}
            >
              {searchStatus?.name ?? 'Select status'}
            </Text>
          </TouchableOpacity>
          {showDropdown && (
            <View
              style={{
                marginTop: -5,
                borderBottomLeftRadius: 6,
                borderBottomRightRadius: 6,
                backgroundColor: '#34353e',
                paddingTop: 10,
                zIndex: 999,
              }}
            >
              {dataList.map((list, index) => {
                return (
                  <TouchableOpacity
                    key={index}
                    style={[
                      styles.dropDownListStyle,
                      { backgroundColor: '#34353e' },
                    ]}
                    onPress={() => {
                      setSearchStatus(list);
                      setShowDropdown(false);
                    }}
                  >
                    <Text
                      style={[
                        fonts.regular,
                        styles.textStyle,
                        //@ts-ignore
                        { color: colors.white },
                      ]}
                    >
                      {list.name}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>
      </View>
    );
  };

  return (
    <>
      <table {...getTableProps()} className="table">
        <th className="th">
          {headerGroups.map((headerGroup) => (
            <tr
              {...headerGroup.getHeaderGroupProps()}
              className="tr"
              style={{ display: 'flex' }}
            >
              {headerGroup.headers.map((column) => (
                <td {...column.getHeaderProps()}>{column.render('Header')}</td>
              ))}
            </tr>
          ))}
        </th>

        <tbody {...getTableBodyProps()}>
          <View style={{ marginBottom: showDropdown ? 120 : 0 }}>
            <View
              style={{
                width: '100%',
                height: 1.5,
                backgroundColor: '#292933',
                marginLeft: -25,
              }}
            />
            {isSwitchOn && renderSearchRow()}
          </View>
          {!!rows.length && (
            //@ts-ignore
            <InfiniteLoader
              // isItemLoaded={isItemLoaded}
              // itemCount={itemCount}
              threshold={4}
            >
              {({ onItemsRendered, ref }) => (
                <FixedSizeList
                  itemCount={rows.length}
                  height={isSwitchOn ? height - 230 : height - 160}
                  itemSize={65}
                  //@ts-ignore
                  minimumBatchSize={10}
                  width={width}
                  onItemsRendered={onItemsRendered}
                  ref={ref}
                >
                  {RenderRow}
                </FixedSizeList>
              )}
            </InfiniteLoader>
          )}
        </tbody>
      </table>
      {!rows.length && (
        <View style={{ marginTop: 40 }}>
          <NoInvoices
            isGSTCredentialProvided={isGSTCredentialProvided}
            deleteAllProgressInvoices={deleteAllProgressInvoices}
            handleUpload={handleUpload}
          />
        </View>
      )}
    </>
  );
};

const styles = EStyleSheet.create({
  searchRow: {
    backgroundColor: '#131419',
    width: '100%',
    height: 65,
    // borderWidth: 1,
    // borderColor: 'red',
    // marginTop: 13.5,
    marginLeft: -25,
    flexDirection: 'row',
  },
  searchInputView: {
    alignSelf: 'center',
  },
  searchInvoiceNumberView: {
    width: '15vw',
    alignSelf: 'center',
    marginLeft: '20vw',
  },
  searchCustomer: {
    height: 40,
    width: '22vw',
    borderColor: '#292933', // #34353e
    borderWidth: 2,
    marginLeft: 25,
    borderRadius: 6,
    color: '#fff',
    fontSize: 12,
    paddingLeft: 11,
  },
  searchInvoiceNumber: {
    height: 40,
    width: '15vw',
    borderColor: '#292933', // #34353e
    borderWidth: 2,
    borderRadius: 6,
    color: '#fff',
    fontSize: 12,
    paddingLeft: 11,
  },
  searchStatusView: {
    height: 40,
    width: '12vw',
    borderColor: '#292933', // #34353e
    borderWidth: 2,
    borderRadius: 6,
    paddingLeft: 11,
  },
  searchIcon: {
    position: 'absolute',
    right: 10,
    top: 10,
    alignSelf: 'center',
  },
  dropDownListStyle: {
    // height: '48rem',
    borderRadius: '6rem',
    paddingLeft: '15rem',
    paddingVertical: '5rem',
    zIndex: 999,
    justifyContent: 'center',
  },
});

export default ReactTable;
