import React, { useContext, useState, useRef, useEffect } from 'react';
import {
  ThemeContext,
  SHARED_SVGS,
  globalStyles,
  AllInclusiveTable,
  CustomPopUp,
  Tag,
  TableSkeleton,
  formatDate,
} from '@zonofi/shared';
import {
  useAppSelector,
  getConfigByTableKey,
  getPrincipalWorkspaceDetails,
  useLazyGetAllCampaignsQuery,
  getWorkspaceId,
  CampaignItem,
  ActiveCampaignView,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ChatDetailsHeader } from './chat-details-header';
import _ from 'lodash';
import './create-campaigns.scss';
import moment from 'moment';
import Icon from 'react-native-easy-icon';

interface ChatDrawerForViewCampaignProps {
  onCloseActionDrawer: () => void;
  setActiveScreen: React.Dispatch<React.SetStateAction<ActiveCampaignView>>;
  fetchCampaignDetails: (id: string) => void;
}

export const ChatDrawerForViewCampaign: React.FC<
  ChatDrawerForViewCampaignProps
> = ({ onCloseActionDrawer, setActiveScreen, fetchCampaignDetails }) => {
  const { theme } = useContext(ThemeContext);
  const [fetchCampaigns, campaignsResponse] = useLazyGetAllCampaignsQuery();

  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);

  const columnConfig = useAppSelector(
    getConfigByTableKey('chatActionViewCampaigns')
  );

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  useEffect(() => {
    fetchCampaigns({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
    });
  }, []);

  React.useEffect(() => {
    if (
      _.isEmpty(campaignsResponse?.data?.data) &&
      campaignsResponse?.isSuccess
    ) {
      setActiveScreen(ActiveCampaignView.EMPTY_VIEW);
    }
  }, [campaignsResponse?.data?.data]);

  const renderCampaignTitle = (item: CampaignItem) => (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenter,
        cursor: 'pointer',
      }}
      onClick={() => fetchCampaignDetails(item?.id)}
    >
      {_.isEmpty(item?.assets) || _.isUndefined(item?.assets) ? (
        <div className="campaign-preview-empty-container">
          <img src={SHARED_SVGS.PhotoIcon} style={{width: 22}} alt="" />
          <div
            style={{
              ...theme.fontConfig.regular,
              ...globalStyles.font10,
            }}
          >
            No Image
          </div>
        </div>
      ) : (
        <img
          src={item?.assets?.[0].preview}
          alt=""
          className="campaign-preview-container"
        />
      )}

      <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
        <div style={{ ...theme.fontConfig.semiBold, ...globalStyles.font14, lineHeight: '19px' }}>
          {item?.name ?? '<Not-Available>'}
        </div>
        <div
          style={{
            ...theme.fontConfig.regular,
            ...globalStyles.font12,
            color: '#676769',
            ...globalStyles.mT2
          }}
        >
          {item?.description ?? '<Not-Available>'}
        </div>
      </div>
    </div>
  );

  const getRowCellDataMap = (campaigns: CampaignItem[]) => {
    return campaigns.map((item: CampaignItem) => ({
      campaignName: renderCampaignTitle(item),
      createdDate: item?.createdDate
        ? moment(item?.createdDate).format('Do MMM, YYYY')
        : '-',
      products: item?.productVariants?.length,
      action: (
        <div
          style={{ cursor: 'pointer' }}
          onClick={() => fetchCampaignDetails(item?.id)}
        >
          <Icon
            type="entypo"
            name="chevron-thin-right"
            size={24}
            color={'#808285'}
          />
        </div>
      ),
    }));
  };

  return (
    <main className="campaigns-container">
      <ChatDetailsHeader
        onClose={onCloseActionDrawer}
        setActiveScreen={setActiveScreen}
      />
      <div className="campaigns-list-container">
        {campaignsResponse?.isLoading || campaignsResponse?.isFetching ? (
          <TableSkeleton columnCount={5} height={'85vh'} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(campaignsResponse?.data?.data ?? [])}
          />
        )}
      </div>
    </main>
  );
};
