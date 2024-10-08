import {
  getWorkspace,
  useAppSelector,
  useLazyGetTeamMemberDetailQuery,
} from '@zonofi/seller-rtk-store';
import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

export const useDetails = () => {
  const workspace = useAppSelector(getWorkspace);
  const [params] = useSearchParams();
  const roleOption = [
    { name: 'Member', id: '1' },
    { name: 'Admin', id: '2' },
    { name: 'Catalouge Manager', id: '3' },
    { name: 'Order Manager', id: '4' },
    { name: 'Order Operator', id: '5' },
    { name: 'CRM User', id: '6' },
  ];

  const typeOption = [
    { name: 'CFA', id: '1' },
    { name: 'Sales', id: '2' },
    { name: 'Member', id: '3' },
  ];

  const [getTeamMemberDetail, teamMemberDetailsResponse] =
    useLazyGetTeamMemberDetailQuery();

  useEffect(() => {
    getTeamMemberDetail({
      teamMemberId: params?.get('id'),
      sellerWorkspaceId: workspace.id,
    });
  },[]);

  return { roleOption, typeOption };
};
