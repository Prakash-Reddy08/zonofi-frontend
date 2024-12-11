import {
  ListInputItemOptions,
  getAppliedFilters,
  getSearchKey,
  getSelectedFilterIds,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCampaignCustomersQuery,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../../helpers';
import { useEffect } from 'react';

interface CampaignCustomerViewInterface {
  campaignId: string;
  selectedHeaderOptionId: number;
}
export const CampaignCustomerView: React.FC<CampaignCustomerViewInterface> = ({
  campaignId,
  selectedHeaderOptionId,
}) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const searchKey = useAppSelector(getSearchKey);
  const appliedFilters = useAppSelector(getAppliedFilters);

  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();

  const { config, paginate, pageNo, nextPage, resetPageNo } = usePagination();

  const getSelectedIds = (key: string) =>
    getSelectedFilterIds(appliedFilters, key);

  useEffect(() => {
    if (campaignId && selectedHeaderOptionId === 1) {
      const stats = getSelectedIds(ListInputItemOptions.messageStatus)?.join(
        ','
      );
      fetchCampaignCustomer({
        id: campaignId,
        ...(searchKey ? { searchKey } : {}),
        workspaceId: workspaceId,
        pageNo: pageNo,
        pageSize: 20,
        ...(stats ? { stats } : {}),
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
      });
    }
  }, [campaignId, selectedHeaderOptionId]);

  return <></>;
};
