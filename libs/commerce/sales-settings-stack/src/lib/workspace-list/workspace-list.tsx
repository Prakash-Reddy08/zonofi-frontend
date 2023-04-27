import { colors, fontConfig, ReactTable, titleTruncate } from '@zonofi/shared';
import React from 'react';
import { View } from 'react-native';
import Icon from 'react-native-easy-icon';

interface Data {
  id: string;
<<<<<<< HEAD
=======
  workspace: string;
  totalMembers: number;
>>>>>>> 70c45a484 (config)
  moduleName: string;
  activeSettings: string;
  lastUpdated: string;
}
export interface WorkspaceListProps {
  onOpenDrawer: (data: Data) => void;
  data: Data[];
}

export const WorkspaceList: React.FC<WorkspaceListProps> = ({
  onOpenDrawer,
  data,
}) => {
  const tableHeader = (headerText: string) => {
    const renderWidth = () => {
      switch (headerText) {
        case 'workspace':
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
          paddingLeft,
        }}
      >
        <p
          style={{
            fontSize: 12,
            color: colors.manatee.color,
            ...fontConfig.default.regular,
          }}
        >
          {headerText}
        </p>
      </div>
    );
  };
  const columns = [
<<<<<<< HEAD
    // {
    //   id: 'workspace',
    //   Header: () => tableHeader('workspace'),
    //   accessor: (data: Data) => {
    //     return (
    //       <div
    //         style={{
    //           display: 'flex',
    //           flexDirection: 'row',
    //           justifyContent: 'flex-start',
    //           width: '15vw',
    //         }}
    //       >
    //         <p
    //           style={{
    //             fontSize: 14,
    //             color: colors.white.color,
    //             ...fontConfig.default.regular,
    //           }}
    //         >
    //           {titleTruncate(data.workspace, 30)}
    //         </p>
    //       </div>
    //     );
    //   },
    // },
    // {
    //   id: 'totalMembers',
    //   Header: () => tableHeader('Total Members'),
    //   accessor: (data: Data) => {
    //     return (
    //       <div
    //         style={{
    //           display: 'flex',
    //           flexDirection: 'row',
    //           justifyContent: 'flex-start',
    //           width: '9vw',
    //         }}
    //       >
    //         <p
    //           style={{
    //             fontSize: 14,
    //             color: colors.white.color,
    //             ...fontConfig.default.regular,
    //           }}
    //         >
    //           {`${data.totalMembers} Members`}
    //         </p>
    //       </div>
    //     );
    //   },
    // },
=======
    {
      id: 'workspace',
      Header: () => tableHeader('workspace'),
      accessor: (data: Data) => {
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
                color: colors.white.color,
                ...fontConfig.default.regular,
              }}
            >
              {titleTruncate(data.workspace, 30)}
            </p>
          </div>
        );
      },
    },
    {
      id: 'totalMembers',
      Header: () => tableHeader('Total Members'),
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
                color: colors.white.color,
                ...fontConfig.default.regular,
              }}
            >
              {`${data.totalMembers} Members`}
            </p>
          </div>
        );
      },
    },
>>>>>>> 70c45a484 (config)
    {
      id: 'moduleName',
      Header: () => tableHeader('Module Name'),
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
                color: colors.white.color,
                ...fontConfig.default.regular,
              }}
            >
              {data?.moduleName}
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
                color: colors.white.color,
                ...fontConfig.default.regular,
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
                color: colors.white.color,
                ...fontConfig.default.regular,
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
                marginRight: 2,
                color: colors.mayaBlue.color,
                ...fontConfig.default.semiBold,
              }}
            >
              Manage Settings
            </p>
            <Icon
              type={'feather'}
              name={'arrow-right-circle'}
              size={20}
              color={colors.mayaBlue.color}
              style={{ marginLeft: 4 }}
            />
          </div>
        );
      },
    },
  ];

  return (
    <View style={{ flex: 1, height: '90vh' }}>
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

export default WorkspaceList;
