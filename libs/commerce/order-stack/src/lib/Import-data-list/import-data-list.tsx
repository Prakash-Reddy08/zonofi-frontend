
import { colors, fontConfig, ReactTable } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import EStyleSheet from 'react-native-extended-stylesheet';


interface ImportDataList {
    id: string,
    serialNo: number,
    title: string,
    sku: string,
    masterDataTitle: string,
    masterSKU: string,
    status: string,
}

interface ImportDataTableProps {
  importData: ImportDataList[],
  sortBySerialNO: string;
  sortByStatus: string;
  handleSortBy?: (value: string, type: string) => void;
  setSortBySerialNo?: (value: string) => void;
  setSortByStatus?: (value: string) => void;
 }

export const ImportDataList: React.FC<ImportDataTableProps> = ({
    importData,
    sortBySerialNO,
    sortByStatus,
    handleSortBy,
    setSortBySerialNo,
    setSortByStatus,
  }) => {
    const [text, setText] = useState('')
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
        let backgroundColor
      if (headerText === 'Master Data Title' || headerText === 'Master SKU') {
        backgroundColor = '#21222B'
      }

        return (
          <p
            style={{
              fontSize: '14px',
              ...fontConfig.default.regular,
              marginLeft: 3,
              width: renderWidth(),
              backgroundColor,
            }}
          >
            {headerText}
          </p>
        );
    }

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
          id: 'serialNo',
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
                    // if (sortBySerialNO === 'ASC') {
                    //   handleSortBy('DESC', 'serialNo');
                    //   setSortBySerialNo('DESC');
                    // } else {
                    //   handleSortBy('ASC', 'serialNo');
                    //   setSortBySerialNo('ASC');
                    // }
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
      
                  {getSvgComponent(sortBySerialNO === 'ASC')}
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
                    {data?.serialNo ?? '-'}
                  </p>
                </div>
              );
            },
        },
        {
          id: 'sku',
          Header: () => {
            return tableHeader('SKU');
          },
          accessor: (data: { sku: string }) => {
            return (
              <div
                style={{
                  textAlign: 'center',
                  fontSize: '14px',
                  ...fontConfig.default.regular,
                }}
              >
                {data.sku}
              </div>
            );
          },
        },
        {
          id: 'masterDataTitle',
          Header: () => {
            return tableHeader('Master Data Title');
          },
          accessor: (data: ImportDataList) => {
            const handleSearch = () => {}
            const backgroundColor = data?.status === 'Product Matched' ? '#21222B' : '#1A1B22'
            return (
              <div>
                {data.status === 'Product Matched' ? (
                  <div
                  style={{
                    textAlign: 'center',
                    fontSize: '14px',
                    ...fontConfig.default.regular,
                    backgroundColor,
                  }}
                >
                  {data.masterDataTitle}
                </div>
                ) : (
                  <View style={styles['inputView']}>
                    <TouchableOpacity onPress={handleSearch} style={styles['searchButton']}>
                        <img alt="" src={SVGS.SearchIcon} />
                    </TouchableOpacity>
                    <TextInput
                      value={text}
                      onChangeText={setText}
                      placeholder="Search product..."
                      placeholderTextColor="#9295a5"
                      style={[
                        {
                          color: 'white',
                          paddingVertical: 0,
                          width: '21rem',
                        },
                      ]}
                    />
                  </View>
                )}
              </div>             
            );
          },
        },
        {
          id: 'masterSKU',
          Header: () => {
            return tableHeader('Master SKU');
          },
          accessor: (data: ImportDataList) => {
            const backgroundColor = data?.status === 'Product Matched' ? '#21222B' : '#1A1B22'
            return (
              <div
                style={{
                  textAlign: 'center',
                  fontSize: '14px',
                  ...fontConfig.default.regular,
                  backgroundColor,
                }}
              >
                {data.status === 'Product Matched' ? (
                  <p style={{color: '#ffffff'}}>{data.masterSKU}</p>
                ) : (
                  <div style={{flexDirection: 'row'}}>
                    <p style={{color: '#6ED2FF', marginRight: 3}}>Find Product</p>
                    <img alt="→" style={{height: 12, width: 12}} src={SVGS.rightArrowCircleIconActive} />
                  </div>
                  
                )}
              </div>
            );
          },
        },
        {
          id: 'status',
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
                    // if (sortByStatus === 'Product Matched') {
                    //   handleSortBy('Product Not Matched', 'status');
                    //   setSortByStatus('Product Not Matched');
                    // } else {
                    //   handleSortBy('Product Matched', 'status');
                    //   setSortByStatus('Product Matched');
                    // }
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
                    {'Status'}
                  </span>
      
                  {getSvgComponent(sortByStatus === 'Product Matched')}
                </div>
              );
            },
            accessor: (data: { status: string }) => {
              const color = data.status === 'Product Matched' ? '#64E6BA' : '#E85B49'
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
                      color,
                    }}
                  >
                    {data?.status ?? '-'}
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
  
const styles = EStyleSheet.create({
    searchButton: {
      height: 18,
      width: 18,
      marginRight: 15,
    },
    inputView: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      border: '1px solid #2D2E38',
      borderRadius: 3,
      height: 39,
      width: "90%",
    },
})  

export default ImportDataList
