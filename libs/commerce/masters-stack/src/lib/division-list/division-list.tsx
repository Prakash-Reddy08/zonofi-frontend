import { Division } from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  colors,
  ColumnConfig,
  ColumnKey,
  DivisionColumnKey,
  ReactTable,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { ActivityIndicator } from 'react-native-paper';
import { useReactTableCell } from '@zonofi/seller-utilities';

/* eslint-disable-next-line */
export interface DivisionListProps {
  data: Division[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  sortBy: string;
  isLoading?: boolean;
  columnConfig: Record<ColumnKey, ColumnConfig>;
}

export const DivisionList: React.FC<DivisionListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  sortBy,
  columnConfig,
  isLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Division Name':
          return '15vw';
        case 'Division Code':
          return '9vw';
        case 'Header Division Name':
          return '9vw';
        case 'Header Division Code':
          return '9vw';
        case 'No. of Customers':
          return '9vw';
        default:
          return '6vw';
      }
    };
    const paddingLeft = headerText === 'Division Name' ? 10 : 0;
    const sortByList = [
      'Division Name',
      'Division Code',
      'State',
      'Header Division Name',
    ];
    const numberList = [
      'Header Division Code',
      'Header Division Name',
      'No. of Customers',
    ];
    let justifyContent = numberList.includes(headerText) ? 'end' : 'flex-start';
    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: justifyContent,
          width: renderWidth(),
          paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: 14,
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.bold.fontFamily,
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          {sortByList.includes(headerText) && setSortBy && setSortDirection ? (
            <>
              {headerText}
              <TouchableOpacity
                onPress={() => {
                  if (headerText === 'Division Name') {
                    setSortBy('Division.name');
                  } else if (headerText === 'Division Code') {
                    setSortBy('Division.code');
                  } else if (headerText === 'State') {
                    setSortBy('State.name');
                  } else if (headerText === 'Pin Code') {
                    setSortBy('postalCode');
                  } else if (headerText === 'Header Division Name') {
                    setSortBy('HeadDivision.name');
                  } else {
                    setSortBy('');
                  }
                  if (sortDirection === 'ASC' && sortBy !== '') {
                    setSortDirection('DESC');
                  } else {
                    if (sortBy !== '') {
                      setSortDirection('ASC');
                    }
                  }
                }}
              >
                <Image
                  source={{ uri: SVGS.SortIcon }}
                  style={{
                    width: 10,
                    height: 10,
                    marginLeft: 5,
                  }}
                />
              </TouchableOpacity>
            </>
          ) : (
            <>{headerText}</>
          )}
        </p>
      </div>
    );
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SVGS.SortIcon
  );

  // const columns = [
  //   {
  //     id: 'name',
  //     Header: () => tableHeader('Division Name'),
  //     accessor: (data: Division) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             width: '15vw',
  //             paddingLeft: 10,
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {titleTruncate(data.name, 30)}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'code',
  //     Header: () => tableHeader('Division Code'),
  //     accessor: (data: Division) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             width: '9vw',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {data?.code}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'state',
  //     Header: () => tableHeader('Header Division Name'),
  //     accessor: (data: Division) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-start',
  //             width: '6vw',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {data?.headDivision?.name}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'subDivisions',
  //     Header: () => tableHeader('Header Division Code'),
  //     accessor: (data: Division) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-end',
  //             width: '12vw',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {data?.headDivision?.code}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  //   {
  //     id: 'customers',
  //     Header: () => tableHeader('No. of Customers'),
  //     accessor: (data: Division) => {
  //       return (
  //         <div
  //           style={{
  //             display: 'flex',
  //             flexDirection: 'row',
  //             justifyContent: 'flex-end',
  //             width: '9vw',
  //           }}
  //         >
  //           <p
  //             style={{
  //               fontSize: 16,
  //               color: theme.text.primary,
  //               fontFamily: theme.fontConfig.regular.fontFamily,
  //             }}
  //           >
  //             {data?.numberOfCustomer}
  //           </p>
  //         </div>
  //       );
  //     },
  //   },
  // ];

  const getRowCellDataMap = (data: Division[]) => {
    return data.map((division, index) => {
      return {
        name: division.name,
        divisionCode: division.code,
        headerDivisionName: division?.headDivision?.name,
        headerDivisionCode: division?.headDivision?.code,
        noOfCustomers: division?.numberOfCustomer || '-',
      };
    });
  };

  return (
    <View style={{ flex: 1, height: '90vh' }}>
      {isLoading ? (
        <ActivityIndicator
          color={'#9295A5'}
          animating
          size={'large'}
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        />
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(data ?? [])}
          // containerRef={containerRef}
          // currentActiveIndex={currentActiveIndex}
          // listItemRefs={listItemRefs}
        />
      )}
    </View>
  );
};

export default DivisionList;
