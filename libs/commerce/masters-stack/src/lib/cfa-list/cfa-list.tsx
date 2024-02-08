import { SVGS } from '@zonofi/commerce-design-system';
import { Location, UpdateProps } from '@zonofi/seller-rtk-store';
import {
  Avatar,
  colors,
  Environment,
  fontConfig,
  getConfigValue,
  ReactTable,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import { sortBy } from 'lodash';
import React, { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { Hoverable } from 'react-native-web-hover';
import Popup from 'reactjs-popup';

/* eslint-disable-next-line */

export interface CfaListProps {
  onOpenDrawer: (obj: UpdateProps) => void;
  data: Location[];
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  sortBy: string;
  onClickEdit?: (id: string) => any;
}

export const CfaList: React.FC<CfaListProps> = ({
  onOpenDrawer,
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  sortBy,
  onClickEdit,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const isZonoDigital = getConfigValue('ENV') === Environment.ZONO_DIGITAL;

  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'CFA Name':
          return '12vw';
        case 'Status':
          return '9vw';
        case 'Mobile Number':
          return '9vw';
        case 'CFA Code':
          return '9vw';
        case 'City':
          return '9vw';
        case 'State':
          return '9vw';
        case 'Pin Code':
          return '9vw';
        case 'No. of Divisions':
          return '9vw';
        case 'No. of Customers':
          return '9vw';
        case '':
          return '3vw';
        default:
          return '6vw';
      }
    };
    const marginLeft = () => {
      switch (headerText) {
        case 'Status':
          return '20px';
        default:
          return '0vw';
      }
    };
    const paddingLeft = headerText === 'CFA Name' ? 10 : 0;
    const sortByList = [
      // 'CFA Name',
      'CFA Code',
      // 'City',
      // 'State',
      'Pin Code',
      // 'No. of Divisions',
      // 'No. of Customers',
    ];
    const numberList = ['No. of Divisions', 'No. of Customers'];
    let justifyContent = numberList.includes(headerText) ? 'end' : 'flex-start';

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: justifyContent,
          width: renderWidth(),
          paddingLeft,
          marginLeft: marginLeft(),
        }}
      >
        <p
          style={{
            fontSize: 14,
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.bold.fontFamily,
          }}
        >
          {sortByList.includes(headerText) ? (
            <>
              {headerText}
              <img
                src={SVGS.SortIcon}
                style={{ marginLeft: 10 }}
                onClick={() => {
                  if (headerText === 'CFA Code') {
                    setSortBy('fulfillmentLocationCode');
                  } else if (headerText === 'Pin Code') {
                    setSortBy('postalCode');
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
              />
            </>
          ) : (
            <>{headerText}</>
          )}
        </p>
      </div>
    );
  };
  let columns = [
    {
      id: 'cfaName',
      Header: () => tableHeader('CFA Name'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '12vw',
            }}
            onClick={() =>
              onOpenDrawer({
                id: data.id,
                cfaCode: data.fulfillmentLocationCode,
              })
            }
          >
            <span
              style={{
                marginRight: 10,
                alignSelf: 'center',
              }}
            >
              <Avatar title={data.supplierName} cfa={true} size={32} />
            </span>
            <p
              style={{
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.table.underline,
                textDecoration: 'underline',
              }}
            >
              {titleTruncate(data?.supplierName, 15)}
            </p>
          </div>
        );
      },
    },
    {
      id: 'status',
      Header: () => tableHeader('Status'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
              marginLeft: 20,
            }}
          >
            <p
              style={{
                fontSize: 10,
                color: data?.isActive ? '#00C17F' : '#E85B49',
                backgroundColor: data?.isActive ? '#64E6BA1A' : '#E85B491A',
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                padding: 4,
                flexDirection: 'row',
                borderRadius: 4,
                letterSpacing: 1,
              }}
            >
              {data?.isActive ? (
                <Icon
                  type={'evilicon'}
                  name={'unlock'}
                  color={'#00C17F'}
                  size={14}
                />
              ) : (
                <Icon
                  type={'evilicon'}
                  name={'lock'}
                  color={'#E85B49'}
                  size={14}
                />
              )}

              {data?.isActive ? 'UNLOCKED' : 'LOCKED'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'mobile',
      Header: () => tableHeader('Mobile Number'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.phone ?? '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'cfaCode',
      Header: () => tableHeader('CFA Code'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.fulfillmentLocationCode ?? '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'city',
      Header: () => tableHeader('City'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.city ?? '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'state',
      Header: () => tableHeader('State'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {titleTruncate(data?.state ?? '-', 15)}
            </p>
          </div>
        );
      },
    },
    {
      id: 'pinCode',
      Header: () => tableHeader('Pin Code'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.postalCode ?? '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'divisions',
      Header: () => tableHeader('No. of Divisions'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.numberOfDivisions ?? '-'}
            </p>
          </div>
        );
      },
    },
    {
      id: 'customers',
      Header: () => tableHeader('No. of Customers'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data?.numberOfCustomers ?? '-'}
            </p>
          </div>
        );
      },
    },
    // {
    //   id: 'options',
    //   Header: () => tableHeader(''),
    //   accessor: (data: Location) => {
    //     return (
    //       <div
    //         style={{
    //           display: 'flex',
    //           flexDirection: 'row',
    //           justifyContent: 'flex-start',
    //           width: '3vw',
    //         }}
    //       >
    //         <Popup
    //           trigger={
    //             <View>
    //               <Icon
    //                 type={'feather'}
    //                 name={'more-vertical'}
    //                 color={colors.manatee.color}
    //                 size={25}
    //               />
    //             </View>
    //           }
    //           on={['click']}
    //           position={['bottom right', 'top right']}
    //           closeOnDocumentClick
    //           contentStyle={{ zIndex: 1500 }}
    //           arrowStyle={{ color: theme.tag }}
    //         >
    //           <div
    //             style={{
    //               backgroundColor: theme.tag,
    //               borderRadius: '4px',
    //               borderColor: '#C9CCD6',
    //               padding: '15px',
    //               borderWidth: 1,
    //               justifyContent: 'center',
    //               alignItems: 'center',
    //             }}
    //           >
    //             <p
    //               style={{
    //                 fontSize: 16,
    //                 color: theme.text.primary,
    //                 fontFamily: theme.fontConfig.regular.fontFamily,
    //                 borderColor: '#C9CCD6',
    //                 borderWidth: 1,
    //               }}
    //             >
    //               {data?.isActive ? 'Deactivate' : 'Activate'}
    //             </p>
    //           </div>
    //         </Popup>
    //       </div>
    //     );
    //   },
    // },
  ];

  if (isZonoDigital) {
    columns.push({
      id: 'options',
      Header: () => tableHeader(''),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
            }}
          >
            <Popup
              trigger={
                <View>
                  <Icon
                    type={'feather'}
                    name={'more-vertical'}
                    color={colors.manatee.color}
                    size={25}
                  />
                </View>
              }
              on={['click']}
              position={['bottom right', 'top right']}
              closeOnDocumentClick
              arrowStyle={{ color: theme.tag }}
            >
              <View
                style={{
                  shadowColor: colors.black.color,
                  shadowOpacity: 0.29,
                  shadowRadius: 12,
                  shadowOffset: { height: 4, width: 0 },
                  backgroundColor: colors.white.color,
                  borderWidth: 1,
                  borderColor: '#C9CCD680',
                  borderRadius: 4,
                  paddingVertical: 6,
                  minWidth: 100,
                }}
              >
                <Hoverable>
                  {({ hovered }) => (
                    <TouchableOpacity
                      style={{
                        backgroundColor: hovered ? '#4481B41F' : 'white',
                        paddingLeft: 8,
                        paddingVertical: 6,
                        paddingRight: 12,
                      }}
                      onPress={() => onClickEdit && onClickEdit(data?.id)}
                    >
                      <Text
                        style={[
                          {
                            fontSize: 16,
                            color: theme.text.primary,
                            ...theme.fontConfig.regular,
                          },
                        ]}
                      >
                        Edit
                      </Text>
                    </TouchableOpacity>
                  )}
                </Hoverable>
              </View>
            </Popup>
          </div>
        );
      },
    });
  }

  return (
    <View
      style={{
        flex: 1,
        overflow: 'scroll',
      }}
    >
      <ReactTable
        columns={columns}
        data={data ? data : []}
        tableStyle={{
          display: ' table',
        }}
        isCustomer={false}
        navigation={() => {}}
        padding={5}
        rowBorder={true}
        margin={true}
      />
    </View>
  );
};

export default CfaList;
