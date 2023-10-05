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
  getMappingDataForSupportUser,
  MappedWorskpaceForSupportResponse,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetWorkspaceQuery,
  useLoginOnBehalfMutation,
} from '@zonofi/seller-rtk-store';
import { dispatch } from 'd3';
import { LoginOnBehalfModal } from '../../login-on-behalf-modal-stack';
import { Navigate, useNavigate } from 'react-router-dom';
const dummyImageData = [pic1, pic2, pic3, pic4];
interface CustomerListProps {
  columns: any;
}

export const SupportCustomersList: React.FC<CustomerListProps> = ({
  columns,
}) => {
  const [onLoginOnBehalf, onLoginOnBehalfResponse] = useLoginOnBehalfMutation();
  const [fetchWorkspaces, workspaceResponse] = useLazyGetWorkspaceQuery();
  const [modalOpen, setModalOpen] = useState(false);
  const mappedWorspaceData = useAppSelector(getMappingDataForSupportUser);
  const navigate = useNavigate();

  useEffect(() => {
    if (onLoginOnBehalfResponse.isSuccess) {
      fetchWorkspaces();
    }
  }, [onLoginOnBehalfResponse]);

  useEffect(() => {
    if (workspaceResponse.isSuccess) {
      // navigate(ALL_ROUTES.HOME_PAGE);
    }
  }, [workspaceResponse]);

  const getRowCellDataMap = (
    mappedWorspaceData: MappedWorskpaceForSupportResponse
  ) => {
    return mappedWorspaceData.workspaceRoles.map((workspaceRole, index) => {
      return {
        customerName: {
          companyName: workspaceRole.workspace.spaceName,
          profilePic: dummyImageData[index % 4],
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
            // setModalOpen(true);
            onLoginOnBehalf({
              workspaceId: workspaceRole.workspace.id,
            });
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
      <LoginOnBehalfModal modalOpen={modalOpen} setModalOpen={setModalOpen} />
    </>
  );
};
