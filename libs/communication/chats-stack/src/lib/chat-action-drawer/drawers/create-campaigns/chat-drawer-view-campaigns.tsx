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
  getWorkspaceId,
  CampaignItem,
  ActiveCampaignView,
  getPaginationKey,
  useGetAllCampaignsMutation,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ChatDetailsHeader } from './chat-details-header';
import _ from 'lodash';
import './create-campaigns.scss';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { titleTruncate } from '@zonofi/common';
import { CustomHeader } from '@zonofi/seller-design-system';

interface ChatDrawerForViewCampaignProps {
  onCloseActionDrawer: () => void;
  setActiveScreen: React.Dispatch<React.SetStateAction<ActiveCampaignView>>;
  fetchCampaignDetails: (id: string) => void;
  clearData: (text: string) => void;
}

export const ChatDrawerForViewCampaign: React.FC<
  ChatDrawerForViewCampaignProps
> = ({
  onCloseActionDrawer,
  setActiveScreen,
  fetchCampaignDetails,
  clearData,
}) => {
  const { theme } = useContext(ThemeContext);
  const pagination = useAppSelector(getPaginationKey);

  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);

  const [fetchCampaignsAPI, fetchCampaignsAPIResponse] =
    useGetAllCampaignsMutation();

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
    fetchCampaignsAPI({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
      },
      body: {
        status: [],
      },
    });
  }, []);

  React.useEffect(() => {
    if (
      _.isEmpty(fetchCampaignsAPIResponse?.data?.data) &&
      fetchCampaignsAPIResponse?.isSuccess
    ) {
      setActiveScreen(ActiveCampaignView.EMPTY_VIEW);
    }
  }, [fetchCampaignsAPIResponse?.data?.data]);

  const renderCampaignTitle = (item: CampaignItem) => (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexRowAlCenter,
        cursor: 'pointer',
        margin: '18px 20px',
      }}
      onClick={() => {
        clearData('');
        fetchCampaignDetails(item?.id);
      }}
    >
      {_.isEmpty(item?.assets) || _.isUndefined(item?.assets) ? (
        <div className="campaign-preview-empty-container">
          <img src={SHARED_SVGS.PhotoIcon} style={{ width: 22 }} alt="" />
          <div
            style={{
              ...theme.fontConfig.regular,
              ...globalStyles.font10,
              color: '#676769',
            }}
          >
            No Image
          </div>
        </div>
      ) : (
        <img
          src={item?.assets?.[0].source}
          alt=""
          className="campaign-preview-container"
        />
      )}

      <div style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}>
        <div
          style={{
            ...theme.fontConfig.semiBold,
            ...globalStyles.font14,
            lineHeight: '19px',
            whiteSpace: 'normal',
          }}
        >
          {titleTruncate(item?.name ?? '<Not-Available>', 60)}
        </div>
        <div
          style={{
            ...theme.fontConfig.regular,
            ...globalStyles.font12,
            color: '#676769',
            ...globalStyles.mT2,
            width: 240,
            whiteSpace: 'normal',
            wordWrap: 'break-word',
          }}
        >
          {titleTruncate(item?.description ?? '<Not-Available>', 80)}
        </div>
      </div>
    </div>
  );

  const getRowCellDataMap = (campaigns: CampaignItem[]) => {
    return campaigns.map((item: CampaignItem) => ({
      campaignName: renderCampaignTitle(item),
      createdDate: (
        <span className="comms-font-size-regular">
          {' '}
          {item?.createdDate
            ? moment(item?.createdDate).format('Do MMM, YYYY')
            : '-'}
        </span>
      ),
      products: item?.productVariantsCount,
      action: (
        <div
          style={{
            cursor: 'pointer',
            ...globalStyles.displayFlex,
            ...globalStyles.justifyContentFlexEnd,
            ...globalStyles.mR10,
          }}
          onClick={() => {
            clearData('');
            fetchCampaignDetails(item?.id);
          }}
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

  const data_ = fetchCampaignsAPIResponse?.data?.data ?? [];
  const data = [...data_]?.sort(
    (a, b) =>
      new Date(b?.updatedDate).getTime() - new Date(a?.updatedDate).getTime() ||
      parseInt(b?.updatedDate.slice(-3)) - parseInt(a?.updatedDate.slice(-3))
  );

  return (
    <main className="campaigns-container">
      <ChatDetailsHeader
        onClose={onCloseActionDrawer}
        setActiveScreen={setActiveScreen}
        clearData={() => {
          clearData('create');
        }}
      />
      <div className="campaigns-list-container">
        <CustomHeader
          left={[]}
          right={['pagination']}
          pagination={{
            startRecord: fetchCampaignsAPIResponse?.data?.startRecord || 0,
            endRecord: fetchCampaignsAPIResponse?.data?.endRecord || 0,
            totalRecords: fetchCampaignsAPIResponse?.data?.totalCount || 0,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(
              (fetchCampaignsAPIResponse?.data?.totalCount || 0) / pageSize
            ),
            setPageSize: setPageSize,
            pageSize: pageSize,
          }}
        />
        {fetchCampaignsAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(data ?? [])}
            headerPaddingLeft={45}
            rowPaddingLeft={45}
          />
        )}
      </div>
    </main>
  );
};
