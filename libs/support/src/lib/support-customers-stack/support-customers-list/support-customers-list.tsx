import { AllInclusiveTable, colors, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import Icon from 'react-native-easy-icon';
import {
  getMappingDataForSupportUser,
  MappedWorskpaceForSupportResponse,
  useAppSelector,
  WorkspaceRoleEntry,
} from '@zonofi/seller-rtk-store';
import { KebabMenu } from '@zonofi/zo-components';

interface CustomerListProps {
  columns: any;
  onSelectCustomer: (data: WorkspaceRoleEntry) => void;
}

export const SupportCustomersList: React.FC<CustomerListProps> = ({
  columns,
  onSelectCustomer,
}) => {
  const mappedWorspaceData = useAppSelector(getMappingDataForSupportUser);
  console.log(mappedWorspaceData, 'return the mappedWorkspacedData');
  const statusMap = {
    IMP: 'Implementation',
    LIV: 'Live',
  };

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
        accountStatus: workspaceRole?.workspace?.businessDetails?.accountStatus
          ? statusMap[
              workspaceRole?.workspace?.businessDetails?.accountStatus
            ] || 'Hold'
          : '',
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
        action: (
          <KebabMenu
            options={[
              {
                icon: SHARED_SVGS.EditIcon,
                text: 'Edit',
                onClick: () => {
                  // navigate(CFA_COMMERCE_ROUTES_VARIABLES.SEGMENT_EDIT(item?.id));
                },
                fontColor: 'black',
              },
            ]}
            anchorOrigin={{
              vertical: 'bottom',
              horizontal: 'right',
            }}
            transformOrigin={{
              vertical: 'top',
              horizontal: 'right',
            }}
          />
        ),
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
