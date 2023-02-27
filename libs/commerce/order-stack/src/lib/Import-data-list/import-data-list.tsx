
import { colors, fontConfig, ReactTable } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';



interface ImportDataList {
    id: string,
    sNo: number,
    title: string,
    sku: string,
    masterDataTitle: string,
    masterSKU: string,
    status: string,
}

interface ImportDataTableProps {
  importData: ImportDataList[],
  sortByOrderDate: string;
  handleSortBy: (value: string, type: string) => void;
  setSortBySerialNo: (value: string) => void;
 }

export const ImportDataTable: React.FC<ImportDataTableProps> = ({
    importData,
    sortByOrderDate,
    handleSortBy,
    setSortBySerialNo,
  }) => {
    const tableHeader = (headerText: string) => {
        const renderWidth = () => {
          switch (headerText) {
            case 'SL.No':
              return '13vw';
            case 'Title':
              return '21vw';
            case 'SKU':
              return '13vw';
            case 'Master Data Title':
              return '13vw';
            case 'Master SKU':
              return '13vw';
            case 'Status':
              return '13vw'
            default:
              return '4vw';
          }
        };
    }
    const renderRow = (value: string) => {
        return (
          <p
            style={{
              fontSize: '14px',
              ...fontConfig.default.regular,
              marginLeft: 3,
              width: '8vw',
            }}
          >
            {value}
          </p>
        );
    };

    const getSvgComponent = (flip: boolean) => {
        return flip ? (
          <img
            alt=""
            src={SVGS.Sort}
            style={{
              transform: 'rotate(180deg)',
              marginLeft: '5px',
              marginTop: '2px',
            }}
          />
        ) : (
          <img
            alt=""
            src={SVGS.Sort}
            style={{ marginLeft: '5px', marginTop: '2px' }}
          />
        );
    };

    const columns = [
        {
            id: 'SL.No',
            Header: () => {
              return (
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'center',
                    alignItems: 'center',
                    cursor: 'pointer',
                    ...fontConfig.default.regular,
                  }}
                  onClick={() => {
                    if (sortByOrderDate === 'ASC') {
                      handleSortBy('DESC', 'orderPlacedAt');
                      setSortBySerialNo('DESC');
                    } else {
                      handleSortBy('ASC', 'orderPlacedAt');
                      setSortBySerialNo('ASC');
                    }
                  }}
                >
                  <span
                    style={{
                      textAlign: 'center',
                      fontSize: '12px',
                      color: colors.manatee.color,
                      marginRight: '2px',
                    }}
                  >
                    {'SL.No'}
                  </span>
      
                  {getSvgComponent(sortByOrderDate === 'ASC')}
                </div>
              );
            },
            accessor: (data: ImportDataList) => {
              return (
                <div
                  style={{
                    ...fontConfig.default.regular,
                    paddingLeft: 10,
                    width: '8vw',
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                >
                  <p
                    style={{
                      width: 100,
                      fontSize: 14,
                    }}
                  >
                    {data?.sNo ?? '-'}
                  </p>
                </div>
              );
            },
        },


    ]
    return (
        <View style={{ flex: 1, zIndex: -1, height: '80%' }}>
          <ReactTable
            columns={columns}
            data={importData ?? []}
            isCustomer={false}
            navigation={() => {}}
            padding={10}
          />
        </View>
    );
  };

  export default ImportDataTable