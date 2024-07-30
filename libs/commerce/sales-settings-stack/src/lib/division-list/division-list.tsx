import { titleTruncate } from '@zonofi/common';
import { Division } from '@zonofi/seller-rtk-store';
import { colors, ReactTable, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface DivisionListProps {
  onOpenDrawer: (id: string) => void;
  data: Division[];
}

export const DivisionList: React.FC<DivisionListProps> = ({
  onOpenDrawer,
  data,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Name':
          return '15vw';
        case 'Code':
          return '9vw';
        case 'No. of Customers':
          return '9vw';
        case 'No. of Team Members':
          return '9vw';
        case 'No. of Products':
          return '9vw';
        default:
          return '6vw';
      }
    };
    const paddingLeft = headerText === 'Name' ? 10 : 0;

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
            fontSize: 12,
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {headerText}
        </p>
      </div>
    );
  };
  const columns = [
    {
      id: 'name',
      Header: () => tableHeader('Name'),
      accessor: (data: Division) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '15vw',
            }}
          >
            <p
              style={{
                fontSize: 14,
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
      Header: () => tableHeader('Code'),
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
                fontSize: 14,
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              {data.code}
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
              justifyContent: 'flex-start',
              width: '9vw',
            }}
          >
            <p
              style={{
                fontSize: 14,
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
      id: 'team',
      Header: () => tableHeader('No. of Team Members'),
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
                fontSize: 14,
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
      id: 'products',
      Header: () => tableHeader('No. of Products'),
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
                fontSize: 14,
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
      id: 'details',
      Header: () => tableHeader(''),
      accessor: (data: Division) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '6vw',
              alignItems: 'center',
            }}
            onClick={() => onOpenDrawer(data.id)}
          >
            <p
              style={{
                fontSize: 12,
                color: colors.mayaBlue.color,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              View Details
            </p>
            <Icon
              type={'font-awesome5'}
              name={'arrow-circle-right'}
              size={10}
              color={colors.mayaBlue.color}
              style={{ marginLeft: 4 }}
            />
          </div>
        );
      },
    },
  ];

  return (
    <View
      // @ts-ignore
      style={{ flex: 1, height: '76vh' }}
    >
      <ReactTable
        columns={columns}
        data={data ?? []}
        isCustomer={false}
        navigation={() => {}}
        padding={4}
        rowBorder={true}
      />
    </View>
  );
};

export default DivisionList;
