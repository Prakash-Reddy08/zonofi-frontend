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
  const initialAccessDetails = {
    customerName: '',
    role: '',
    userType: '',
    cfaLocationId: '',
    expiryDate: '',
    actionType: ActionType.ADD_ACCESS,
  };
  const [accessDetails, setAccessDetails] =
    React.useState<AccessDetails>(initialAccessDetails);
  const [roleList, setRoleList] = React.useState(initialRoleList);
  const [fetchCFA, CFAResponse] = useLazyGetAllCfaLocationsQuery();
  const [createUser, createUserResponse] = useAddSupportUserMutation();
  const [selectedWorkspace, setSelectedWorkspace] =
    React.useState<WorkspaceRoleEntry>();
  const [isOpenModal, setIsOpenModal] = React.useState(false);

  const cfaLocationList = React.useMemo(() => {
    return (
      CFAResponse?.data?.cfas?.cfas?.map((cfa) => {
        return {
          mainText: cfa?.supplierName,
          id: cfa?.id,
        };
      }) ?? []
    );
  }, [CFAResponse]);
  const [getMappedWorkspacesForSupportUser] =
    useGetMappedWorkspacesForSupportUserMutation();

  const onUpdateUser = () => {
    // let workspaceRoleDetails = [];
    // if (selectedIds) {
    //   workspaceRoleDetails = selectedIds?.map((each) => {
    //     return {
    //       workspaceId: each,
    //       roles: [accessDetails.role],
    //       userType: accessDetails.role === 'cfa' ? 'CFA' : 'Member',
    //       cfaId: accessDetails.cfaLocationId,
    //       startDate: new Date().toISOString(),
    //       endDate: accessDetails?.expiryDate,
    //     };
    //   });
    // } else {
    //   workspaceRoleDetails = [
    //     {
    //       workspaceId: selectedWorkspace?.id,
    //       roles: [accessDetails.role],
    //       userType: accessDetails.role === 'cfa' ? 'CFA' : 'Member',
    //       cfaId: accessDetails.cfaLocationId,
    //       startDate: new Date().toISOString(),
    //       endDate: accessDetails?.expiryDate,
    //     },
    //   ];
    // }

    const workspaceRoleDetails = [
      {
        workspaceId: selectedWorkspace?.id,
        roles: [accessDetails.role],
        userType: accessDetails.role === 'cfa' ? 'CFA' : 'Member',
        cfaId: accessDetails.cfaLocationId,
        startDate: new Date().toISOString(),
        endDate: accessDetails?.expiryDate,
      },
    ];

    const body = {
      userId: mappedWorspaceData?.id,
      firstName: mappedWorspaceData?.firstName,
      mobile: mappedWorspaceData?.mobile,
      role: 'support',
      email: mappedWorspaceData?.email,
      workspaceRoles: workspaceRoleDetails,
    };

    createUser(body);
    setIsOpenModal(false);
  };
  const inputList = React.useMemo(() => {
    return [
      {
        title: 'Customer Name*',
        optionList: [],
        initialValue: [
          {
            id: accessDetails.customerName,
            mainText: accessDetails.customerName,
          },
        ],
        disabled: true,
      },
      {
        title: 'Role*',
        optionList: roleList,
        initialValue: roleList.filter((role) => role.id === accessDetails.role),
        onSelect: (role: string) => {
          setAccessDetails((prev) => ({
            ...prev,
            role,
            userType: role === 'cfa' ? 'CFA' : 'Member',
            cfaLocationId: role === 'cfa' ? '' : accessDetails.cfaLocationId,
          }));
        },
      },
      {
        title: 'Type*',
        optionList: [],
        disabled: true,
        initialValue: [
          {
            id: accessDetails.userType,
            mainText: accessDetails.userType,
          },
        ],
      },
      {
        title: 'Select CFA Location*',
        enableSearch: true,
        optionList: cfaLocationList,
        initialValue: cfaLocationList.filter(
          (cfaLocation: DropDownOptions) =>
            cfaLocation?.id === accessDetails?.cfaLocationId
        ),
        onSelect: (cfaLocationId: string) => {
          setAccessDetails((prev) => ({ ...prev, cfaLocationId }));
        },
      },
    ];
  }, [selectedWorkspace, accessDetails, cfaLocationList]);

  const onEditHandler = (customerWorkspace: WorkspaceRoleEntry) => {
    //  customer is principal or cfa
    if (
      !customerWorkspace.workspace?.isBuyer &&
      customerWorkspace.workspace?.isBuyer
    ) {
      setRoleList(initialRoleList);
    } else {
      setRoleList(initialRoleList.filter((role) => role.id !== 'cfa'));
    }

    const foundWorkSpaceRoleEntry = mappedWorspaceData?.workspaceRoles?.find(
      (item) => item?.id === customerWorkspace?.id
    );

    console.log(
      foundWorkSpaceRoleEntry,
      'foundWorkSpaceRoleEntry',
      customerWorkspace
    );

    setAccessDetails({
      actionType: ActionType.EDIT_ACCESS,
      customerName: customerWorkspace?.workspace?.spaceName,
      role: foundWorkSpaceRoleEntry?.workspaceRole?.slug,
      userType:
        foundWorkSpaceRoleEntry?.workspaceRole?.title === 'CFA'
          ? 'CFA'
          : 'Member',
      cfaLocationId: foundWorkSpaceRoleEntry?.cfaId ?? '',
      expiryDate: foundWorkSpaceRoleEntry?.endDate ?? '',
    });

    setSelectedWorkspace(customerWorkspace);
    setIsOpenModal(true);
  };

  React.useEffect(() => {
    if (
      selectedWorkspace?.id &&
      !selectedWorkspace?.workspace?.isBuyer &&
      selectedWorkspace.workspace?.isSeller
    ) {
      fetchCFA({
        workspaceId: selectedWorkspace?.id,
      });
    }
  }, [selectedWorkspace]);

  React.useEffect(() => {
    if (selectedWorkspace?.id) {
      getMappedWorkspacesForSupportUser({
        supportUserId: selectedWorkspace?.id,
      });
    }
  }, [createUserResponse]);
  const isUserActionDisable = React.useMemo(() => {
    return (
      !accessDetails?.customerName ||
      !accessDetails?.role ||
      !accessDetails.userType ||
      !accessDetails.expiryDate ||
      (accessDetails?.role === 'cfa' ? !accessDetails?.cfaLocationId : false)
    );
  }, [accessDetails]);

  return {
    inputList,
    isOpenModal,
    setIsOpenModal,
    accessDetails,
    setAccessDetails,
    isUserActionDisable,
    selectedWorkspace,
    onUpdateUser,
    onEditHandler,
  };
};
