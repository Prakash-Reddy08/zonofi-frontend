import React, {
  useContext,
  useState,
  useRef,
  useEffect,
  useCallback,
} from 'react';
import {
  ThemeContext,
  SHARED_SVGS,
  globalStyles,
  AllInclusiveTable,
  CustomPopUp,
  Tag,
  TableSkeleton,
  formatDate,
  CustomSvg,
  VideoThumbnail,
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
  dispatch,
  updateEpochTimeWithScreen,
  getEpochRangeWithScreen,
  EpochScreenType,
  SiftScreenEnum,
  getAppliedFiltersByScreen,
  getSearchKey,
  getSearchActiveScreen,
  useLazyGetCampaignFiltersQuery,
} from '@zonofi/seller-rtk-store';
import { debounce } from 'lodash';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ChatDetailsHeader } from './chat-details-header';
import _ from 'lodash';
import './create-campaigns.scss';
import moment from 'moment';
import Icon from 'react-native-easy-icon';
import { titleTruncate } from '@zonofi/common';
import {
  AppliedSiftFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { GetStatus, GetString } from '@zonofi/zo-components';
import { fileData } from './hooks/chat-action-create-campaign';

interface ChatDrawerForViewCampaignProps {
  onCloseActionDrawer: () => void;
  setActiveScreen: React.Dispatch<React.SetStateAction<ActiveCampaignView>>;
  fetchCampaignDetails: (id: string) => void;
  clearData: (text: string) => void;
  setSelectedIds: React.Dispatch<React.SetStateAction<number[]>>;
  fileData: fileData;
  selectedCampaignId?: string;
}

export const ChatDrawerForViewCampaign: React.FC<
  ChatDrawerForViewCampaignProps
> = ({
  onCloseActionDrawer,
  setActiveScreen,
  fetchCampaignDetails,
  clearData,
  setSelectedIds,
  fileData,
  selectedCampaignId,
}) => {
  const { theme } = useContext(ThemeContext);
  const pagination = useAppSelector(getPaginationKey);

  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);

  const [fetchCampaignsAPI, fetchCampaignsAPIResponse] =
    useGetAllCampaignsMutation();
  const [getCampaignFilters] = useLazyGetCampaignFiltersQuery();
  const [openCalender, setOpenCalender] = useState(false);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const workspaceId = useAppSelector(getWorkspaceId);
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);

  const columnConfig = useAppSelector(
    getConfigByTableKey('chatActionViewCampaigns')
  );
  const searchKey = useAppSelector(getSearchKey);
  const dateSelectionRange = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.SEND_CAMPAIGN)
  );
  const appliedSiftFilters = useAppSelector(
    getAppliedFiltersByScreen(SiftScreenEnum.SEND_CAMPAIGN_SCREEN)
  );

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const getColor = (status: string) => {
    if (status === 'Not Published') {
      return {
        bgColor: '#fdf3ec',
        fontColor: '#F08943',
      };
    }

    return { bgColor: '#4F9E521A', fontColor: '#4F9E52' };
  };

  const renderEmptyView = () => {
    return (
      <main className="empty-container">
        <div className="empty-campaigns-container">
          <div className="heading" style={theme.fontConfig.semiBold}>
            No campaign yet!
          </div>
          <div className="description" style={theme.fontConfig.regular}>
            No campaign has been created yet. Please create a campaign and send
            it to the customer.
          </div>
          <div
            className="create-button comms-font-size-regular"
            style={theme.fontConfig.semiBold}
            onClick={() => {
              setSelectedIds([]);
              setActiveScreen(ActiveCampaignView.TEMPLATE_VIEW);
            }}
          >
            {fileData?.uri?.startsWith('https') || selectedCampaignId
              ? 'Modify Campaign'
              : ' Create Campaign'}
          </div>
        </div>
      </main>
    );
  };

  const fetchCampaignList = () => {
    const status = appliedSiftFilters?.campaignStatus;
    const imagePreview = appliedSiftFilters?.imagePreview;
    const type = appliedSiftFilters?.type;
    fetchCampaignsAPI({
      workspaceId,
      sellerWorkspaceId: selectedPrincipal?.sellerId || workspaceId,
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
        startDate: `${moment(dateSelectionRange?.startDate).format(
          'YYYY-MM-DD'
        )} 00:00:00`,
        endDate: `${moment(dateSelectionRange?.endDate).format(
          'YYYY-MM-DD'
        )} 23:59:59`,
      },
      body: {
        ...(status ? { status } : {}),
        ...(imagePreview ? { imagePreview } : {}),
        ...(type ? { type } : {}),
      },
    });
  };

  const debounceSearch = useCallback(
    debounce((searchKey) => {
      if (activeSearchScreen === 'sendCampaignScreen') {
        fetchCampaignsAPI({
          workspaceId: workspaceId,
          sellerWorkspaceId: workspaceId,
          body: {
            status: [],
          },
          params: {
            searchKeyword: searchKey,
          },
        });
      }
    }, 1000),
    [searchKey]
  );

  useEffect(() => {
    if (searchKey !== '') {
      debounceSearch(searchKey);
    }

    if (searchKey?.length === 0) {
      fetchCampaignList();
    }

    return () => {
      debounceSearch.cancel();
    };
  }, [searchKey]);

  useEffect(() => {
    getCampaignFilters({
      workspaceId: workspaceId,
      sellerWorkspaceId: workspaceId,
      pageNo: 1,
      pageSize: 40,
    });
  }, []);

  useEffect(() => {
    fetchCampaignList();
  }, [
    pageNo,
    pageSize,
    JSON.stringify(appliedSiftFilters),
    JSON.stringify(dateSelectionRange),
  ]);

  React.useEffect(() => {
    if (
      _.isEmpty(fetchCampaignsAPIResponse?.data?.data) &&
      fetchCampaignsAPIResponse?.isSuccess
    ) {
      setActiveScreen(ActiveCampaignView.EMPTY_VIEW);
    }
  }, [fetchCampaignsAPIResponse?.data?.data]);

  const renderCampaignTitle = (item: CampaignItem) => {
    const format = item?.template?.components?.find(
      (x) => x?.type === 'HEADER'
    )?.format;
    return (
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
        {_.isEmpty(item?.assets) ||
        (_.isUndefined(item?.assets) && item?.imagePreview === 'LIST') ? (
          <img
            src={SHARED_SVGS.CampaignDefaultImg}
            alt=""
            className="campaign-preview-container"
          />
        ) : format === 'VIDEO' ? (
          <div style={{ ...globalStyles.mR16 }}>
            <VideoThumbnail
              src={item?.assets?.[0]?.source}
              height={50}
              width={!_.isNull(item?.assets?.[0]?.source) ? 82 : 72}
            />
          </div>
        ) : (
          <img
            src={item?.assets?.[0]?.source}
            alt=""
            className="campaign-preview-container"
          />
        )}

        <div
          style={{ ...globalStyles.displayFlex, ...globalStyles.flexColumn }}
        >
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
              ...globalStyles.displayFlex,
              ...globalStyles.flexRowAlCenter,
            }}
          >
            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.SchedulerIcon}
                height={16}
                width={16}
                colors={{
                  fill: '#8C8C8C',
                }}
              />
              <GetString
                text={`${
                  item?.startDate && !_.isEmpty(item?.startDate)
                    ? moment(item?.startDate, 'DD-MM-YYYY HH:mm:ss').format(
                        'DD MMM, hh:mm A'
                      )
                    : '-'
                } to ${
                  item?.endDate && !_.isEmpty(item?.endDate)
                    ? moment(item?.endDate, 'DD-MM-YYYY HH:mm:ss')?.format(
                        'DD MMM YYYY hh:mm A'
                      )
                    : '-'
                } `}
                fontSize="12px"
                fontColor="#8C8C8C"
                style={{ whiteSpace: 'nowrap' }}
              />
            </div>

            <div
              style={{
                ...globalStyles.displayFlex,
                ...globalStyles.flexRowAlCenter,
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.CustomersIcon}
                height={16}
                width={16}
                colors={{
                  fill: '#8C8C8C',
                }}
              />
              <GetString
                text={`${item?.customersCount}  `}
                fontSize="12px"
                fontColor="#8C8C8C"
                style={{ whiteSpace: 'nowrap' }}
              />
              <div className="campaign-screen-vr-line" />
              <CustomSvg
                svg={SHARED_SVGS.ProductIcon}
                height={16}
                width={16}
                colors={{
                  fill: '#8C8C8C',
                }}
              />
              <GetString
                text={` ${item?.productVariantsCount}`}
                fontSize="12px"
                fontColor="#8C8C8C"
                style={{ whiteSpace: 'nowrap' }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  const getRowCellDataMap = (campaigns: CampaignItem[]) => {
    return campaigns.map((item: CampaignItem) => ({
      campaignName: renderCampaignTitle(item),
      type: item?.type === 'ORDER' ? 'order' : 'Enquiry',
      view:
        item?.imagePreview === 'LIST'
          ? 'One Frame'
          : item?.imagePreview === 'CUSTOM'
          ? 'Custom'
          : 'Carousel',
      createdDate: (
        <span className="comms-font-size-regular">
          {' '}
          {item?.createdDate
            ? moment(item?.createdDate).format('Do MMM, YYYY')
            : '-'}
        </span>
      ),
      products: item?.productVariantsCount,
      status: (
        <GetStatus
          text={item?.status}
          bgColor={getColor(item?.status).bgColor}
          fontColor={getColor(item?.status).fontColor}
        />
      ),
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
        showBackIcon={false}
        clearData={() => {
          clearData('create');
        }}
      />
      <div className="campaigns-list-container">
        <div style={{ paddingLeft: 4 }}>
          <CustomHeader
            left={[]}
            right={['search', 'calendar', 'filter', 'pagination']}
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
            calendar={{
              dateSelectionRange: dateSelectionRange,
              setDateSelectionRange: (val) => {
                dispatch(
                  updateEpochTimeWithScreen({
                    startDate: val?.startDate,
                    endDate: val?.endDate,
                    screen: EpochScreenType.SEND_CAMPAIGN,
                  })
                );
              },
              open: openCalender,
              setOpen: setOpenCalender,
            }}
            filter={{}}
            SiftScreenType={SiftScreenEnum.SEND_CAMPAIGN_SCREEN}
            search={{
              placeholderText: 'Search by Campaign Name',
              searchActiveScreen: 'sendCampaignScreen',
            }}
          />
        </div>

        <AppliedSiftFilterView
          epochScreenType={EpochScreenType.SEND_CAMPAIGN}
        />

        {fetchCampaignsAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : data?.length > 0 ? (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(data ?? [])}
            headerPaddingLeft={45}
            rowPaddingLeft={45}
            wrapperClassName={'fixActionColumn'}
          />
        ) : (
          renderEmptyView()
        )}
      </div>
    </main>
  );
};
