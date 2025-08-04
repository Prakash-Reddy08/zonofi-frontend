import {
  CustomerWorkspace,
  MappedWorskpaceForSupportResponse,
  useAddSupportUserMutation,
  useGetMappedWorkspacesForSupportUserMutation,
  useLazyGetAllCfaLocationsQuery,
  WorkspaceRoleEntry,
} from '@zonofi/seller-rtk-store';
import { DropDownOptions } from '@zonofi/shared';
import React from 'react';

const initialRoleList = [
  { id: 'cfa', mainText: 'CFA' },
  { id: 'member', mainText: 'Member' },
  { id: 'adm', mainText: 'Admin' },
];

interface SupportCustomersHook {
  mappedWorspaceData: MappedWorskpaceForSupportResponse;
}
enum ActionType {
  EDIT_ACCESS = 'edit',
  DELETE_ACCESS = 'delete',
  ADD_ACCESS = 'add',
}

interface AccessDetails {
  customerName: string;
  role: string;
  userType: string;
  cfaLocationId: string;
  expiryDate: string;
  actionType: ActionType;
}

export const useSupportCustomersHook = ({
  mappedWorspaceData,
}: SupportCustomersHook) => {
  const [selectedWorkspace, setSelectedWorkspace] = React.useState<string>();
  const [isOpenModal, setIsOpenModal] = React.useState(false);
  const [getMappedWorkspacesForSupportUser] =
    useGetMappedWorkspacesForSupportUserMutation();

  const onEditHandler = (customerWorkspace: WorkspaceRoleEntry) => {
    //  customer is principal or cfa

    const foundWorkSpaceRoleEntry = mappedWorspaceData?.workspaceRoles?.find(
      (item) => item?.id === customerWorkspace?.id
    );

    setSelectedWorkspace(foundWorkSpaceRoleEntry?.id);
    setIsOpenModal(true);
  };

  const fetchSupportUserApI = () => {
    if (mappedWorspaceData?.id) {
      getMappedWorkspacesForSupportUser({
        supportUserId: mappedWorspaceData?.id,
      });
    }
  };

  return {
    isOpenModal,
    setIsOpenModal,
    selectedWorkspace,
    onEditHandler,
    fetchSupportUserApI,
  };
};
