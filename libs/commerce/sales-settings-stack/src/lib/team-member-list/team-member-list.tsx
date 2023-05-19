import {
  colors,
  fontConfig,
  LoadingSpinner,
  ReactTable,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface TeamMemberListProps {
  data: TeamMemberData[];
  isLoading: boolean;
}

export interface TeamMemberData {
  id: string;
  teamMemberName: string;
  teamMemberCode: string;
  role: string;
}

export const TeamMemberList: React.FC<TeamMemberListProps> = ({
  data,
  isLoading,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  console.log(data, 'TeamMemberData');
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'Name & Job Role':
          return '13vw';
        case 'Team Members ID':
          return '13vw';
        default:
          return '5vw';
      }
    };

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'flex-start',
          width: renderWidth(),
        }}
      >
        <div
          style={{
            fontSize: 12,
            color: colors.manatee.color,
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          {headerText}
        </div>
      </div>
    );
  };

  const columns = [
    {
      id: 'name',
      Header: () => tableHeader('Name & Job Role'),
      accessor: (data: TeamMemberData) => {
        return (
          <div style={{ width: '13vw' }}>
            <div
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {data?.teamMemberName}
            </div>
            <div
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                fontSize: 14,
                color: colors.manatee.color,
              }}
            >
              {data.role}
            </div>
          </div>
        );
      },
    },
    {
      id: 'code',
      Header: () => tableHeader('Team Members ID'),
      accessor: (data: TeamMemberData) => {
        return (
          <div style={{ width: '13vw' }}>
            <div
              style={{
                fontFamily: theme.fontConfig.condensedRegular.fontFamily,
                fontSize: 14,
                color: theme.text.primary,
              }}
            >
              {data?.teamMemberCode}
            </div>
          </div>
        );
      },
    },
    {
      id: 'edit',
      Header: () => tableHeader(''),
      accessor: () => {
        return (
          <div style={{ width: '5vw' }}>
            <div
              style={{
                backgroundColor: theme.button.primary,
                borderRadius: 6,
                paddingLeft: 20,
                paddingRight: 20,
                paddingTop: 10,
                paddingBottom: 10,
                marginTop: 10,
                marginBottom: 10,
                alignItems: 'center',
              }}
            >
              <div
                style={{
                  fontFamily: theme.fontConfig.medium.fontFamily,
                  fontSize: 12,
                  color: colors.white.color,
                  textAlign: 'center',
                }}
              >
                Edit
              </div>
            </div>
          </div>
        );
      },
    },
  ];

  return (
    <View style={{ flex: 1, maxHeight: '85%' }}>
      {isLoading ? (
        <LoadingSpinner size={'large'} />
      ) : (
        <ReactTable
          columns={columns}
          data={data ?? []}
          isCustomer={false}
          rowBorder={false}
          navigation={() => {}}
          padding={4}
        />
      )}
    </View>
  );
};

export default TeamMemberList;
