import { AllInclusiveTable, ALL_ROUTES, colors } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { dummyData } from './dummyData';
import { default as pic1 } from './company-images/1.png';
import { default as pic2 } from './company-images/2.png';
import { default as pic3 } from './company-images/3.png';
import { default as pic4 } from './company-images/4.png';
import Icon from 'react-native-easy-icon';
import {
  clearSession,
  CreateUserResponse,
  dispatch,
  getMappingDataForSupportUser,
  MappedWorskpaceForSupportResponse,
  updateSelectedPrincipal,
  updateUser,
  useAppSelector,
  useLazyGetUserPermissionsQuery,
  useLazyGetWorkspaceQuery,
  useLoginOnBehalfMutation,
  WorkspaceRoleEntry,
} from '@zonofi/seller-rtk-store';
import { LoginOnBehalfModal } from '../../login-on-behalf-modal-stack';
import { useNavigate } from 'react-router-dom';
const dummyImageData = [pic1, pic2, pic3, pic4];
interface CustomerListProps {
  columns: any;
}

export const SupportCustomersList: React.FC<CustomerListProps> = ({
  columns,
}) => {
  const [onLoginOnBehalf, onLoginOnBehalfResponse] = useLoginOnBehalfMutation();
    const [getUserPermissions] = useLazyGetUserPermissionsQuery();

    const [fetchWorkspaces, workspaceResponse] = useLazyGetWorkspaceQuery();
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedUserData, setSelectedUserData] =
      useState<WorkspaceRoleEntry>({
        startDate: '',
        endDate: '',
        cfaId: '',
        userType: '',
        workspace: {
          id: '',
          spaceName: '',
          code: null,
          location: null,
          address: null,
          userId: '',
          createdDate: '',
          updatedDate: '',
          updatedBy: null,
          profilePic: null,
          timeZone: '',
          isBuyer: false,
          isSeller: false,
          defaultCurrencyCode: '',
          isoLanguageCode: null,
          isoCountryCode: '',
        },
        workspaceRole: {
          id: '',
          createdDate: '',
          updatedDate: '',
          title: '',
          slug: '',
          isActive: false,
          description: '',
          isSeller: false,
          isBuyer: false,
          parentRoleId: null,
        },
      });

    const mappedWorspaceData = useAppSelector(getMappingDataForSupportUser);
    const navigate = useNavigate();

    useEffect(() => {
      if (onLoginOnBehalfResponse.isSuccess) {
        getUserPermissions();

        setTimeout(() => {
          fetchWorkspaces();
        }, 290);
      }
    }, [onLoginOnBehalfResponse]);

  useEffect(() => {
    console.log(workspaceResponse, 'workspaceResponse');
    if (workspaceResponse.isSuccess) {
      console.log('I am navigating', ALL_ROUTES.HOME_PAGE, navigate);
      navigate(ALL_ROUTES.HOME_PAGE.path);
      const userData: CreateUserResponse = {
        id: '',
        mobile: '',
        firstName: selectedUserData.workspace.spaceName,
        workspaceRoles: [selectedUserData.workspaceRole.slug],
        role: '',
      };
      // fetchUserPermissions({
      //   roleSlugs: [selectedUserData.workspaceRole.slug],
      // });

      dispatch(updateUser(userData));
    }
  }, [workspaceResponse]);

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
            setModalOpen(true);
            setSelectedUserData(workspaceRole);
          },
        },
      };
    });
  };

  return (
    <>
      <AllInclusiveTable
        columns={columns}
        data={getRowCellDataMap(mappedWorspaceData)}
      />
      <LoginOnBehalfModal
        onConfirm={() =>
          onLoginOnBehalf({ workspaceId: selectedUserData.workspace.id })
        }
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
        selectedUserData={selectedUserData}
      />
    </>
  );
};
