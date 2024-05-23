import { AllInclusiveTable, colors } from '@zonofi/shared';
import React from 'react';
import Icon from 'react-native-easy-icon';
import {
  getMappingDataForSupportUser,
  MappedWorskpaceForSupportResponse,
  useAppSelector,
  WorkspaceRoleEntry,
} from '@zonofi/seller-rtk-store';

interface CustomerListProps {
  columns: any;
  onSelectCustomer: (data: WorkspaceRoleEntry) => void;
}

export const SupportCustomersList: React.FC<CustomerListProps> = ({
  columns,
  onSelectCustomer,
}) => {
  const mappedWorspaceData = useAppSelector(getMappingDataForSupportUser);

  const getRowCellDataMap = (
    mappedWorspaceData: MappedWorskpaceForSupportResponse
  ) => {
    return mappedWorspaceData.workspaceRoles.map((workspaceRole, index) => {
      return {
        customerName: {
          companyName: workspaceRole.workspace.spaceName,
          profilePic: null,
        },
        customerCode: workspaceRole.workspace.code,
        role: workspaceRole.workspaceRole.title,
        select: {
          title: 'Select',
          image: (
            <Icon
              type="font-awesome5"
              name="arrow-circle-right"
              size={14}
              style={[{ color: colors.steelBlue.color, marginLeft: 6 }]}
            />
          ),
          isHyperLink: true,
          navigate: () => {
            onSelectCustomer(workspaceRole);
          },
        },
      };
    });
  };

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(mappedWorspaceData)}
    />
  );
};
