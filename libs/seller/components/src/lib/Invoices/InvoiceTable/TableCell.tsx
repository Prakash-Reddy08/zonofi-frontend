import React, { useContext } from 'react';
import { Cell } from 'react-table';
import FilterInputTextField from '../FilterInputTextField';
import { Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../colors';
import { InvoiceColumnTypes } from '../types/enum';
import Popup from 'reactjs-popup';
import { MoreOptionArray2 } from '../helpers';
import { SVGS } from '../../Assets';
import { ThemeContext } from '@zonofi/shared';

interface TableCellModifiedProps {
  cell: Cell<any, any>;
  row: any;
  index: number;
  onSearchPress: (inputText: string, type: string) => void;
  closeSearchView: () => void;
  openCalendarSearch: () => void;
  searchDate?: string;
  setSearchDate?: (value: any) => void;
  getFilterInputDocValue: (inputValue: string) => void;
  getFilterInputCustomerValue: (inputValue: string) => void;
  filterInputDoc: string;
  filterInputCustomerName: string;
  moreOptionsEventHandler: (inputText: string, data: object) => void;
}

const TableCellModified: React.FC<TableCellModifiedProps> = ({
  cell,
  row,
  index,
  onSearchPress,
  closeSearchView,
  // openCalendarSearch,
  // searchDate,
  setSearchDate,
  getFilterInputCustomerValue,
  getFilterInputDocValue,
  filterInputCustomerName,
  filterInputDoc,
  moreOptionsEventHandler,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const getTable = () => {
    if (index === 0) {
      switch (cell.column.id) {
        // case 'createdDate':
        //   return (
        //     <td
        //       {...cell.getCellProps()}
        //       style={{
        //         borderBottom: 'none',
        //         padding: '16px',
        //         paddingLeft: 0,
        //         display: 'flex',
        //         justifyContent: 'center',
        //         flex: 1,
        //         backgroundColor: theme.table.highlight,
        //       }}>
        //       <FilterInputTextField
        //         placeholder={searchDate ? searchDate : 'Search Invoice Date'}
        //         getFilterInput={(inputText) => console.log(inputText)}
        //         onSearchPress={(inputText) => {
        //           console.log(inputText, 'slo');
        //           onSearchPress(inputText, InvoiceColumnTypes.CreatedDate);
        //         }}
        //         type={'date'}
        //         openCalendarSearch={openCalendarSearch}
        //         setSearchDate={setSearchDate}
        //       />
        //     </td>
        //   );
        case 'docNumber':
          return (
            <td
              {...cell.getCellProps()}
              style={{
                borderBottom: 'none',
                padding: '16px',
                paddingLeft: 0,
                display: 'flex',
                justifyContent: 'center',
                flex: 1,
                backgroundColor: theme.table.highlight,
              }}
            >
              <FilterInputTextField
                placeholder="Search Doc Number"
                getFilterInput={(inputText) =>
                  getFilterInputDocValue(inputText)
                }
                filterInput={filterInputDoc}
                onSearchPress={(inputText) => {
                  onSearchPress(inputText, InvoiceColumnTypes.InvoiceNumber);
                }}
                type={'docText'}
                setSearchDate={setSearchDate}
              />
            </td>
          );
        case 'customerName':
          return (
            <td
              {...cell.getCellProps()}
              style={{
                borderBottom: 'none',
                padding: '16px',
                paddingLeft: 0,
                display: 'flex',
                justifyContent: 'flex-start',
                flex: 1,
                backgroundColor: theme.table.highlight,
              }}
            >
              <FilterInputTextField
                placeholder="Search Customer Name"
                getFilterInput={(inputText) =>
                  getFilterInputCustomerValue(inputText)
                }
                onSearchPress={(inputText) => {
                  onSearchPress(inputText, InvoiceColumnTypes.CustomerName);
                }}
                filterInput={filterInputCustomerName}
                type={'customerNameText'}
                setSearchDate={setSearchDate}
              />
            </td>
          );
        case 'search':
          return (
            <td
              {...cell.getCellProps()}
              style={{
                borderBottom: 'none',
                padding: '16px',
                display: 'flex',
                justifyContent: 'center',
                flex: 1,
                backgroundColor: theme.table.highlight,
              }}
            >
              <TouchableOpacity onPress={closeSearchView}>
                <View
                  style={{
                    height: 24,
                    width: 24,
                  }}
                >
                  <img src={SVGS.CloseIconSVG} />
                </View>
              </TouchableOpacity>
            </td>
          );

        case 'invoiceAmount':
          return (
            <td
              {...cell.getCellProps()}
              style={{
                borderBottom: 'none',
                padding: '16px',
                display: 'flex',
                justifyContent: 'flex-end',
                flex: 1,
              }}
            ></td>
          );
        default:
          return (
            <td
              {...cell.getCellProps()}
              style={{
                borderBottom: 'none',
                padding: '16px',
                display: 'flex',
                justifyContent: 'center',
                flex: 1,
              }}
            ></td>
          );
      }
    } else {
      if (cell.column.id === 'search') {
        return (
          <td
            {...cell.getCellProps()}
            onClick={() => {
              console.log(cell);
            }}
            style={{
              borderBottom: 'none',
              padding: '16px',
              display: 'flex',
              justifyContent: 'center',
              flex: 1,
              cursor: 'pointer',
            }}
          >
            <View
              style={{
                flex: 1,
                flexDirection: 'row',
                padding: 12,
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              {MoreOptionArray2.map((value) => {
                return (
                  <Popup
                    position={'bottom right'}
                    trigger={
                      <TouchableOpacity
                        style={{
                          marginRight: '22px',
                          padding: '3px',
                        }}
                        onPress={() =>
                          moreOptionsEventHandler(value.text, row.original)
                        }
                      >
                        {value.icon}
                      </TouchableOpacity>
                    }
                    on={'hover'}
                  >
                    <View
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        flex: 1,
                        height: 35,
                        width: 150,
                        backgroundColor: Colors.zonoMidnightSkyBackground,
                        padding: 15,
                        borderRadius: 5,
                        justifyContent: 'flex-start',
                      }}
                    >
                      {value.icon}
                      <Text
                        style={{
                          fontFamily: 'Fira Sans',
                          fontSize: 14,
                          color: Colors.zonoWhite,
                        }}
                      >
                        {value.text}
                      </Text>
                    </View>
                  </Popup>
                );
              })}
            </View>
          </td>
        );
      } else {
        return (
          <td
            {...cell.getCellProps()}
            style={{
              borderBottom: 'none',
              padding: '16px',
              marginRight:
                (cell.column as any)?.alignment === 'flex-end' ? '3%' : 0,
              display: 'flex',
              justifyContent: (cell.column as any)?.alignment ?? 'center',
              flex: 1,
            }}
          >
            {cell.render('Cell')}
          </td>
        );
      }
    }
  };

  return getTable();
};

export default TableCellModified;
