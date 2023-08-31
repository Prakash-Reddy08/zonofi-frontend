import { Division } from '@zonofi/seller-rtk-store';
import {
  colors,
  ReactTable,
  ThemeContext,
  titleTruncate,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { SVGS } from '@zonofi/commerce-design-system';
import { ActivityIndicator } from 'react-native-paper';

/* eslint-disable-next-line */
export interface DivisionListProps {
  data: Division[];
  setSortBy?: (value: string) => void;
  sortDirection?: string;
  setSortDirection?: (value: string) => void;
  sortBy?: string;
  isLoading?: boolean;
}

export const DivisionList: React.FC<DivisionListProps> = ({
  data,
  setSortBy,
  sortDirection,
  setSortDirection,
  sortBy,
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
        case 'Head Division Name':
          return '9vw';
        case 'Head Division Code':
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
      'Pin Code',
      'No. of Head Divisions',
      'No. of Customers',
    ];
    const numberList = ['Head Division Code', 'No. of Customers'];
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
          {sortByList.includes(headerText) ? (
            <>
              {headerText}
              <TouchableOpacity
                onPress={() => {
                  if (headerText === 'Division Name') {
                    setSortBy('name');
                  } else if (headerText === 'Division Code') {
                    setSortBy('code');
                  } else if (headerText === 'State') {
                    setSortBy('state');
                  } else if (headerText === 'Pin Code') {
                    setSortBy('postalCode');
                  } else if (headerText === 'No. of Head Divisions') {
                    setSortBy('');
                  } else if (headerText === 'No. of Customers') {
                    setSortBy('');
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
                    width: 12,
                    height: 12,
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
  const columns = [
    {
      id: 'name',
      Header: () => tableHeader('Division Name'),
      accessor: (data: Division) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '15vw',
              paddingLeft: 10,
            }}
          >
            <p
              style={{
                fontSize: 16,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {titleTruncate(data.name, 30)}
            </p>
          </div>
        );
      },
    },
    {
      id: 'code',
      Header: () => tableHeader('Division Code'),
      accessor: (data: Division) => {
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
              {data?.code}
            </p>
          </div>
        );
      },
    },
    {
      id: 'state',
      Header: () => tableHeader('Head Division Name'),
      accessor: (data: Division) => {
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
              {data?.headDivision?.name}
            </p>
          </div>
        );
      },
    },
    {
      id: 'subDivisions',
      Header: () => tableHeader('Head Division Code'),
      accessor: (data: Division) => {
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
              {data?.headDivision?.code}
            </p>
          </div>
        );
      },
    },
    {
      id: 'customers',
      Header: () => tableHeader('No. of Customers'),
      accessor: (data: Division) => {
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
              {data?.numberOfCustomer}
            </p>
          </div>
        );
      },
    },
  ];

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
        <ReactTable
          columns={columns}
          data={data ?? []}
          isCustomer={false}
          navigation={() => {}}
          padding={5}
          rowBorder={true}
        />
      )}
    </View>
  );
};

export default DivisionList;
