import {
  getWorkspace,
  useAppSelector,
  useAssignTeamMemberToDivisionMutation,
  useLazyGetDivisionsQuery,
  useLazyGetRolesAndPermissionsQuery,
  useUpdateTeamEmailMutation,
  useUpdateTeamMemberInviteMutation,
  useUpdateTeamMobileMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { SalesManData } from './useSalesManagementTabs';
import { useSearchParams } from 'react-router-dom';

interface UseDetailsProps {
  salesManData?: SalesManData;
}

const typeOption = [
  { name: 'CFA', id: '1' },
  { name: 'Sales', id: '2' },
  { name: 'Member', id: '3' },
];
export const useDetails = (props: UseDetailsProps) => {
  const { salesManData } = props;
  const [params] = useSearchParams();
  const workspace = useAppSelector(getWorkspace);
  const [userRole, setUserRole] = useState<{ id: string; name: string }[]>([]);
  const [userName, setUserName] = useState(salesManData.name);
  const [userEmail, setUserEmail] = useState(salesManData.email);
  const [userMobile, setUserMobile] = useState(salesManData.mobile);
  const [editDetails, setEditDetails] = useState(false);
  const [editPhnEmail, setEditPhnEmail] = useState(false);
  const [userType, setUserType] = useState<{ id: string; name: string }>({
    id: '',
    name: '',
  });
  const [userRoleOption, setUserRoleOption] = useState<
    { id: string; name: string }[]
  >([]);
  const [selectedDivision, setSelectedDivision] = useState<
    { id: string; name: string }[]
  >([]);
  const [divisionOption, setDivisionOption] = useState<
    { id: string; name: string }[]
  >([]);
  const [editDivision, setEditDivision] = useState(false);
  const [getRoles, rolesResponse] = useLazyGetRolesAndPermissionsQuery();
  const [updateEmail] = useUpdateTeamEmailMutation();
  const [updateMobile] = useUpdateTeamMobileMutation();
  const [updateTeamMember] = useUpdateTeamMemberInviteMutation();
  const [fetchDivisions, divisionsResponse] = useLazyGetDivisionsQuery();
  const [assignTeamMember] = useAssignTeamMemberToDivisionMutation();

  const updateUserPhnEmail = () => {
    if (salesManData.email !== userEmail) {
      updateEmail({
        newEmail: userEmail,
        inviteId: params?.get('id'),
        workspaceId: workspace.id,
      });
    }
    if (salesManData.mobile !== userMobile) {
      updateMobile({
        newMobile: userMobile,
        inviteId: params?.get('id'),
        workspaceId: workspace.id,
      });
    }
    setEditPhnEmail(false);
  };

  const updateUserTypeRoleAndName = () => {
    updateTeamMember({
      workspaceId: workspace.id,
      inviteId: params?.get('id'),
      roleIds: userRole.map((role) => role.id),
      teamMemberDetails: {
        employeeName: userName,
      },
      userType: userType.name,
    });

    setEditDetails(false);
  };

  const updateDivision = () => {
    assignTeamMember({
      workspaceId: workspace.id,
      teamMemberId: params?.get('id'),
      divisionIds: selectedDivision.map((division) => division.id),
    });

    setEditDivision(false);
  };

  useEffect(() => {
    if (salesManData.userType) {
      setUserType(
        typeOption.find((option) => salesManData.userType === option.name)
      );
    }

    if (salesManData.name) {
      setUserName(salesManData.name);
    }

    if (salesManData.userRole) {
      const data = salesManData.userRole.map((role) => ({
        id: role.roleId,
        name: role.title,
      }));
      setUserRole(data);
    }

    if (salesManData.email) {
      setUserEmail(salesManData.email);
    }

    if (salesManData.mobile) {
      setUserMobile(salesManData.mobile);
    }

    if (salesManData.divisions) {
      setSelectedDivision(
        salesManData.divisions.map((division) => ({
          id: division?.division?.id,
          name: division?.division?.name,
        }))
      );
    }
  }, [salesManData]);

  useEffect(() => {
    if (userRoleOption.length === 0) {
      getRoles({});
    }
    if (divisionOption.length === 0) {
      fetchDivisions({ workspaceId: workspace.id });
    }
  }, []);

  useEffect(() => {
    if (rolesResponse.isSuccess) {
      const data = rolesResponse?.data?.roles.map((role) => ({
        id: role.id,
        name: role.title,
      }));

      setUserRoleOption(data);
    }
  }, [rolesResponse]);

  useEffect(() => {
    if (divisionsResponse.isSuccess) {
      const data = divisionsResponse?.data?.divisions?.map((divison) => ({
        id: divison?.id,
        name: divison?.name,
      }));

      setDivisionOption(data);
    }
  }, [divisionsResponse]);

  return {
    selectedDivision,
    divisionOption,
    userRole,
    typeOption,
    userRoleOption,
    editDetails,
    editPhnEmail,
    userType,
    userName,
    userEmail,
    editDivision,
    userMobile,
    setUserMobile,
    setUserEmail,
    setEditDivision,
    setSelectedDivision,
    setUserRole,
    setUserName,
    setUserType,
    setEditPhnEmail,
    setEditDetails,
    updateUserPhnEmail,
    updateUserTypeRoleAndName,
    updateDivision,
  };
};
