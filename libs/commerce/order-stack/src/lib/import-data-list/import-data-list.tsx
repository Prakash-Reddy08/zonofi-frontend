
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
              return '4vw';
            case 'Title':
              return '8vw';
            case 'SKU':
              return '8vw';
            case 'Master Data Title':
              return '8vw';
            case 'Master SKU':
              return '8vw';
            case 'Status':
              return '8vw'
            default:
              return '4vw';
          }
        };
        let backgroundColor 
        const marginLeft = headerText === 'Title' || headerText === 'Master Data Title' ? -160 : -50
      if (headerText === 'Master Data Title' || headerText === 'Master SKU') {
        backgroundColor = '#21222B'
      }

        return (
          <p
            style={{
              fontSize: '14px',
              ...fontConfig.default.regular,
              marginLeft,
              color: colors.manatee.color,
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
                    cursor: 'pointer',
                    ...fontConfig.default.regular,
                    alignItems: 'center',
                    height: 44,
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
                      textAlign: 'left',
                      fontSize: '12px',
                      color: colors.manatee.color,
                      marginRight: 2,
                      marginLeft: 2,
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
                    display: 'flex',
                    flexDirection: 'row',
                    justifyContent: 'flex-start',
                    alignItems: 'center',
                    width: '9vw',
                  }}
                >
                  <p
                    style={{
                      textAlign: 'left',
                      width: 100,
                      fontSize: 14,
                      paddingLeft: 2,
                    }}
                  >
                    {data?.serialNo ?? '-'}
                  </p>
                </div>
              );
            },
        },
        {
          id: 'title',
          Header: () => {
            return tableHeader('Title');
          },
          accessor: (data: ImportDataList) => {
            return (
              <div
                style={{
                  textAlign: 'left',
                  fontSize: '14px',
                  ...fontConfig.default.regular,
                  marginLeft: -95,
                }}
              >
                {data.title}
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
                  textAlign: 'left',
                  fontSize: '14px',
                  ...fontConfig.default.regular,
                  marginLeft: 14,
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
            const height = importData.length * 58
            return (
              <>
                <div 
                  style={{
                    flexDirection: 'column',
                    position: 'absolute',
                    left: '38%',
                    top: 0,
                    height: height,
                    width: '35vw',   
                    backgroundColor: colors.darkGunmetal.color,
              }}
            >
               
              <p 
                style={{
                  padding: 20,
                  color: colors.zonoWhite.color,
                  ...fontConfig.default.regular,
                  textAlign: 'left',
              }}
              >
                Master Data
              </p>
            <div style={{ border: '0.2px solid #292933', marginTop: 10 }} />
            </div>
              {tableHeader('Master Data Title')}
            </>
            )
          },
          accessor: (data: ImportDataList) => {
            const handleSearch = () => {}
            // const backgroundColor = data?.status === 'Product Matched' ? '#21222B' : '#1A1B22'
            return (
              <div>
                {data.status === 'Product Matched' ? (
                  <div
                  style={{
                    textAlign: 'left',
                    fontSize: '14px',
                    ...fontConfig.default.regular,
                    marginLeft: -135,
                    height: 39,
                  }}
                >
                  {data.masterDataTitle}
                </div>
                ) : (
                  <>
                  <div 
                    style={{
                      width: '35vw', 
                      height: 58,
                      backgroundColor: '#1A1B22',
                      border: '1px solid #E85B49',
                      borderRadius: 5,
                      position: 'relative',
                    }}
                  />
                  <div 
                    style={{
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      border: '1px solid #34353E',
                      borderRadius: 3,
                      height: 39,
                      width: "90%", 
                      marginLeft: -135,
                      zIndex: 400,
                    }}
                  >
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
                  </div>
                  </>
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
                  textAlign: 'left',
                  fontSize: '14px',
                  ...fontConfig.default.regular,
                  backgroundColor,
                }}
              >
                {data.status === 'Product Matched' ? (
                  <div style={{ backgroundColor: '#21222B'}}>
                    <p style={{color: '#ffffff'}}>{data.masterSKU}</p>
                  </div>
                ) : (
                  <div 
                    style={{
                      display: 'flex', 
                      flexDirection: 'row', 
                      alignItems: 'center',
                      zIndex: 400
                    }}
                  >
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
                    alignItems: 'center',
                    cursor: 'pointer',
                    ...fontConfig.default.regular,
                    height: 44,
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
                      textAlign: 'left',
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
                    display: 'flex',
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                >
                  <p
                    style={{
                      width: 100,
                      fontSize: 14,
                      minWidth: '8vw',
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
      marginRight: 10,
      marginLeft: 10
    },
})  

export default ImportDataList