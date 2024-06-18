import { titleTruncate } from '@zonofi/common';
import { colors, ReactTable, ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';

interface Data {
  id: string;
  name: string;
  noOfModules: string;
  activeSettings: string;
  lastUpdated: string;
}
export interface CustomersListProps {
  onOpenDrawer: (data: Data) => void;
  data: Data[];
}

export const CustomersList: React.FC<CustomersListProps> = ({
  onOpenDrawer,
  data,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Customer Name':
          return '15vw';
        case 'Total Members':
          return '9vw';
        case 'Module Name':
          return '9vw';
        case 'Active Settings':
          return '9vw';
        case 'Last Uploaded':
          return '9vw';
        case 'Actions':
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
          minWidth: 110,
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
      id: 'customerName',
      Header: () => tableHeader('Customer Name'),
      accessor: (data: Data) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '15vw',
              alignSelf: 'center',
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
      id: 'noOfModules',
      Header: () => tableHeader('No Of Modules'),
      accessor: (data: Data) => {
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
              {data?.noOfModules}
            </p>
          </div>
        );
      },
    },
    {
      id: 'activeSettings',
      Header: () => tableHeader('Active Settings'),
      accessor: (data: Data) => {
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
              {data?.activeSettings}
            </p>
          </div>
        );
      },
    },
    {
      id: 'lastUpdated',
      Header: () => tableHeader('Last Updated'),
      accessor: (data: Data) => {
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
              {data?.lastUpdated}
            </p>
          </div>
        );
      },
    },
    {
      id: 'actions',
      Header: () => tableHeader('Actions'),
      accessor: (data: Data) => {
        return (
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'flex-start',
              width: '7vw',
              alignItems: 'center',
            }}
            onClick={() => onOpenDrawer(data)}
          >
            <p
              style={{
                fontSize: 14,
                minWidth: 110,
                marginRight: 2,
                color: theme.enableEdit ? theme.text.primary : theme.secondary,
                fontFamily: theme.fontConfig.semiBold.fontFamily,
              }}
            >
              Manage Settings
            </p>
            <Icon
              type={'feather'}
              name={'arrow-right-circle'}
              size={20}
              color={theme.enableEdit ? theme.text.primary : theme.secondary}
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
      style={{ flex: 1, height: '90vh', zIndex: -1 }}
    >
      <ReactTable
        columns={columns}
        data={data}
        isCustomer={false}
        navigation={() => {}}
        padding={4}
        rowBorder={true}
      />
    </View>
  );
};

export default CustomersList;
