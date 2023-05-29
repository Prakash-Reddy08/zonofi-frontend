import { SVGS } from '@zonofi/commerce-design-system';
import { Division } from '@zonofi/seller-rtk-store';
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

/* eslint-disable-next-line */
export interface DivisionListProps {
  data: Division[];
}

export const DivisionList: React.FC<DivisionListProps> = ({ data }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Division Name':
          return '15vw';
        case 'Division Code':
          return '9vw';
        case 'State':
          return '9vw';
        case 'No. of Head Divisions':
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
      'State',
      'No. of Head Divisions',
      'No. of Customers',
    ];
    const numberList = ['No. of Head Divisions', 'No. of Customers'];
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
          }}
        >
          {/* {sortByList.includes(headerText) ? (
            <>
              {headerText}
              <img src={SVGS.SortIcon} style={{ marginLeft: 10 }} />
            </>
          ) : (
            <>{headerText}</>
          )} */}
          {headerText}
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
      Header: () => tableHeader('State'),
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
              {data?.state?.name}
            </p>
          </div>
        );
      },
    },
    {
      id: 'subDivisions',
      Header: () => tableHeader('No. of Head Divisions'),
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
              -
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
      <ReactTable
        columns={columns}
        data={data ?? []}
        isCustomer={false}
        navigation={() => {}}
        padding={5}
        rowBorder={true}
      />
    </View>
  );
};

export default DivisionList;
