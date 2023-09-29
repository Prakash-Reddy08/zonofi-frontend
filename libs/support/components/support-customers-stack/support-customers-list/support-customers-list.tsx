import { AllInclusiveTable, colors } from '@zonofi/shared';
import React, { useEffect, useState } from 'react';
import { dummyData } from './dummyData';
import { default as pic1 } from './company-images/1.png';
import { default as pic2 } from './company-images/2.png';
import { default as pic3 } from './company-images/3.png';
import { default as pic4 } from './company-images/4.png';
import Icon from 'react-native-easy-icon';
import {
  clearSession,
  updateSelectedPrincipal,
  useLazyGetWorkspaceQuery,
  useLoginOnBehalfMutation,
} from '@zonofi/seller-rtk-store';
import { dispatch } from 'd3';
import { LoginOnBehalfModal } from '../../login-on-behalf-modal-stack';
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

  useEffect(() => {
    if (onLoginOnBehalfResponse.isSuccess) {
      fetchWorkspaces();
    }
  }, [onLoginOnBehalfResponse]);

  const getRowCellDataMap = (customersList) => {
    return customersList.map((item: any, index) => {
      return {
        customerName: {
          companyName: item.companyName,
          profilePic: dummyImageData[index % 4],
        },
        customerCode: item.companyCode,
        role: item.role,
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
              workspaceId: 'dfeeb69f-a5c7-4b4a-b34d-435ace903021',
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
        data={getRowCellDataMap(dummyData ?? []) ?? []}
      />
      <LoginOnBehalfModal modalOpen={modalOpen} setModalOpen={setModalOpen} />
    </>
  );
};
