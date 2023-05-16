import { SVGS } from '@zonofi/commerce-design-system';
import { Location } from '@zonofi/seller-rtk-store';
import {
  colors,
  fontConfig,
  ReactTable,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';
import Popup from 'reactjs-popup';

/* eslint-disable-next-line */

export interface UpdateProps {
  id: string;
  cfaCode: string;
}

export interface CfaListProps {
  onOpenDrawer: (obj: UpdateProps) => void;
  data: Location[];
}

export const CfaList: React.FC<CfaListProps> = ({ onOpenDrawer, data }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'CFA Name':
          return '9vw';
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
        case 'Number of Customers':
          return '9vw';
        case '':
          return '5vw';
        default:
          return '6vw';
      }
    };
    const paddingLeft = headerText === 'CFA Name' ? 30 : 0;
    const sortByList = [
      'CFA Name',
      'CFA Code',
      'City',
      'State',
      'Pin Code',
      'No. of Divisions',
      'Number of Customers',
    ];

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          width: renderWidth(),
          paddingLeft,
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
              <img src={SVGS.SortIcon} style={{ marginLeft: 10 }} />
            </>
          ) : (
            <>{headerText}</>
          )}
        </p>
      </div>
    );
  };
  const columns = [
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
              width: '9vw',
              paddingLeft: 30,
            }}
            onClick={() =>
              onOpenDrawer({
                id: data.id,
                cfaCode: data.fulfillmentLocationCode,
              })
            }
          >
            <p
              style={{
                fontSize: 16,
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.table.underline,
                textDecoration: 'underline',
              }}
            >
              {data.supplierName}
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
            }}
          >
            <p
              style={{
                fontSize: 10,
                color: data?.isActive ? '#00C17F' : '#E85B49',
                backgroundColor: data?.isActive ? '#64E6BA1A' : '#E85B491A',
                fontFamily: theme.fontConfig.semiBold.fontFamily,
                padding: 4,
              }}
            >
              {data?.isActive ? 'ACTIVE' : 'INACTIVE'}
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
              {data?.fulfillmentLocationCode}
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
              {'-'}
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
              {titleTruncate(data?.stateCode, 15)}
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
              {data?.postalCode}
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
              justifyContent: 'center',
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
              {data?.numberOfDivisions}
            </p>
          </div>
        );
      },
    },
    {
      id: 'customers',
      Header: () => tableHeader('Number of Customers'),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'center',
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
              {data?.numberOfCustomers}
            </p>
          </div>
        );
      },
    },
    {
      id: 'options',
      Header: () => tableHeader(''),
      accessor: (data: Location) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-end',
              width: '5vw',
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
              contentStyle={{ zIndex: 1500 }}
              arrowStyle={{ color: theme.tag }}
            >
              <div
                style={{
                  backgroundColor: theme.tag,
                  borderRadius: '4px',
                  borderColor: '#C9CCD6',
                  padding: '15px',
                  borderWidth: 1,
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <p
                  style={{
                    fontSize: 16,
                    color: theme.text.primary,
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    borderColor: '#C9CCD6',
                    borderWidth: 1,
                  }}
                >
                  {data?.isActive ? 'Deactivate' : 'Activate'}
                </p>
              </div>
            </Popup>
          </div>
        );
      },
    },
  ];
  return (
    <View style={{ flex: 1, height: '100vh' }}>
      <ReactTable
        columns={columns}
        data={data ? data : []}
        isCustomer={false}
        navigation={() => {}}
        padding={5}
      />
    </View>
  );
};

export default CfaList;
