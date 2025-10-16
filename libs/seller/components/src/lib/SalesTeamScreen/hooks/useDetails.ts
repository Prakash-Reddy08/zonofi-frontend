import {
  getWorkspace,
  useAppSelector,
  useAssignTeamMemberToDivisionMutation,
  useLazyGetAllLocationsQuery,
  useLazyGetDivisionsQuery,
  useLazyGetRolesAndPermissionsQuery,
  useUpdateTeamEmailMutation,
  useUpdateTeamMemberInviteMutation,
  useUpdateTeamMobileMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { SalesManData } from './useSalesManagementTabs';
import { useSearchParams } from 'react-router-dom';
import { ToastType, TostMsg } from '@zonofi/shared';
import {
  splitPhoneNumber,
  updatePhoneNumberWithCountryCode,
} from '@zonofi/common';

interface UseDetailsProps {
  salesManData?: SalesManData;
}

const typeOption = [
  { label: 'CFA', value: 'CFA' },
  { label: 'Member', value: 'Member' },
];
export const useDetails = (props: UseDetailsProps) => {
  const { salesManData } = props;
  const [params] = useSearchParams();
  const workspace = useAppSelector(getWorkspace);
  const [userRole, setUserRole] = useState<{ id: string; name: string }[]>([]);
  const [userName, setUserName] = useState(salesManData.name);
  const [userEmail, setUserEmail] = useState(salesManData.email);
  const [userMobile, setUserMobile] = useState(salesManData.mobile);
  const [userCountryCode, setUserCountryCode] = useState(salesManData.mobile);
  const [editDetails, setEditDetails] = useState(false);
  const [editPhnEmail, setEditPhnEmail] = useState(false);
  const [userType, setUserType] = useState<string>('');

  const [userRoleOption, setUserRoleOption] = useState<
    { id: string; name: string }[]
  >([]);
  const [selectedDivision, setSelectedDivision] = useState<
    { id: string; name: string }[]
  >([]);
  const [selectedCfa, setSelectedCfa] = useState<{ id: string; name: string }>({
    id: '',
    name: '',
  });
  const [divisionOption, setDivisionOption] = useState<
    { id: string; name: string }[]
  >([]);
  const [cfaOption, setCfaOption] = useState<{ id: string; name: string }[]>(
    []
  );
  const [editDivision, setEditDivision] = useState(false);
  const [toastMsg, setToastMsg] = useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });
  const [getRoles, rolesResponse] = useLazyGetRolesAndPermissionsQuery();
  const [updateEmail, updateEmailRes] = useUpdateTeamEmailMutation();
  const [updateMobile, updateMobileRes] = useUpdateTeamMobileMutation();
  const [updateTeamMember, updateTeamMemberRes] =
    useUpdateTeamMemberInviteMutation();
  const [fetchDivisions, divisionsResponse] = useLazyGetDivisionsQuery();
  const [assignTeamMember, assignTeamMemberRes] =
    useAssignTeamMemberToDivisionMutation();
  const [cfaRequest, cfaResponse] = useLazyGetAllLocationsQuery();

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
        newMobile: updatePhoneNumberWithCountryCode(userMobile),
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
      userType: userType === 'Member' ? 'M' : userType,
    });

    setEditDetails(false);
  };

  const updateCfaOrDivision = () => {
    if (salesManData.userType === 'CFA') {
      updateTeamMember({
        workspaceId: workspace.id,
        inviteId: params?.get('id'),
        teamMemberDetails: {},
        CFAIds: [selectedCfa.id],
      });
    }

    if (salesManData.userType === 'Sales') {
      assignTeamMember({
        workspaceId: workspace.id,
        teamMemberId: params?.get('id'),
        divisionIds: selectedDivision.map((division) => division.id),
      });
    }
    setEditDivision(false);
  };

  useEffect(() => {
    if (salesManData.userType) {
      if (salesManData.userType === 'M') {
        setUserType('Member');
      } else {
        setUserType(salesManData?.userType);
      }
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
      const phoneData = splitPhoneNumber(salesManData.mobile);
      setUserMobile(phoneData.phone);
      setUserCountryCode(phoneData.dialCode);
    }

    if (salesManData.cfas) {
      const cfa = salesManData?.cfas[0]?.fulfillmentLocation;
      setSelectedCfa({ id: cfa?.id, name: cfa?.supplierName });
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
    if (salesManData.userType === 'Sales' && divisionOption.length === 0) {
      fetchDivisions({ workspaceId: workspace.id });
    }

    if (salesManData.userType === 'CFA' && cfaOption.length === 0) {
      cfaRequest({
        workspaceId: workspace.id,
      });
    }
  }, [salesManData]);

  useEffect(() => {
    if (rolesResponse.isSuccess) {
      const data = rolesResponse?.data?.roles.map((role) => ({
        id: role?.id,
        name: role?.title,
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

  useEffect(() => {
    if (cfaResponse.isSuccess) {
      const data = cfaResponse?.data?.cfas?.map((cfa) => ({
        id: cfa?.id,
        name: cfa?.supplierName,
      }));
      console.log('data', data);
      setCfaOption(data);
    }
  }, [cfaResponse]);

  useEffect(() => {
    if (
      updateTeamMemberRes.isSuccess ||
      assignTeamMemberRes.isSuccess ||
      updateEmailRes.isSuccess ||
      updateMobileRes.isSuccess
    ) {
      setToastMsg({
        toast: true,
        toastType: ToastType.SUCCESS,
        msg: 'Details Updated Sucessfully',
        title: 'Success',
      });
    }
  }, [
    updateTeamMemberRes,
    assignTeamMemberRes,
    updateEmailRes,
    updateMobileRes,
  ]);

  useEffect(() => {
    if (toastMsg.toast) {
      setTimeout(
        () => setToastMsg({ ...toastMsg, title: '', msg: '', toast: false }),
        3000
      );
    }
  }, [toastMsg.toast]);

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
    cfaOption,
    selectedCfa,
    toastMsg,
    workspace,
    setToastMsg,
    setSelectedCfa,
    setUserMobile,
    userCountryCode,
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
    updateCfaOrDivision,
  };
};
