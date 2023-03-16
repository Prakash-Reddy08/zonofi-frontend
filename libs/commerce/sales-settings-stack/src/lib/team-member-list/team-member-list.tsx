import { colors, fontConfig, LoadingSpinner, ReactTable } from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';

/* eslint-disable-next-line */
export interface TeamMemberListProps {
  data: TeamMemberData[];
  isLoading: boolean;
}

export interface TeamMemberData {
  id: string;
  teamMemberName: string;
  teamMemberPhone: string;
  role: string;
}

export const TeamMemberList: React.FC<TeamMemberListProps> = ({
  data,
  isLoading,
}) => {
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
            ...fontConfig.default.regular,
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
                ...fontConfig.default.condensedRegular,
                fontSize: 14,
                color: colors.white.color,
              }}
            >
              {data?.teamMemberName}
            </div>
            <div
              style={{
                ...fontConfig.default.regular,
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
      Header: () => tableHeader('Mobile Number'),
      accessor: (data: TeamMemberData) => {
        return (
          <div style={{ width: '13vw' }}>
            <div
              style={{
                ...fontConfig.default.condensedRegular,
                fontSize: 14,
                color: colors.white.color,
              }}
            >
              {data?.teamMemberPhone}
            </div>
          </div>
        );
      },
    },
    // {
    //   id: 'edit',
    //   Header: () => tableHeader(''),
    //   accessor: () => {
    //     return (
    //       <div style={{ width: '5vw' }}>
    //         <div
    //           style={{
    //             backgroundColor: colors.onyx.color,
    //             borderRadius: 6,
    //             paddingLeft: 20,
    //             paddingRight: 20,
    //             paddingTop: 10,
    //             paddingBottom: 10,
    //             marginTop: 10,
    //             marginBottom: 10,
    //             alignItems: 'center',
    //           }}
    //         >
    //           <div
    //             style={{
    //               ...fontConfig.default.medium,
    //               fontSize: 12,
    //               color: colors.white.color,
    //               textAlign: 'center',
    //             }}
    //           >
    //             Edit
    //           </div>
    //         </div>
    //       </div>
    //     );
    //   },
    // },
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
