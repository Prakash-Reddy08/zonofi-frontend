import {
  AudienceCustomer,
  getConfigByTableKey,
  getSearchActive,
  getSearchKey,
  getWorkspaceId,
  ScreenNameEnums,
  useAppSelector,
  useLazyGetAgentAudienceQuery,
  useUpdateAgentAudienceMutation,
} from '@zonofi/seller-rtk-store';
import {
  useUserViewPreferenceUtils,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  Chips,
  ChipsListItem,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import { ZoCustomerDetails, ZoSwitch } from '@zonofi/zo-components';
import React, { useEffect, useState } from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { AudienceFooter } from './audience-footer';

export const Audience: React.FC = () => {
  const initialColumnConfig = useAppSelector(
    getConfigByTableKey('agentAudienceConfig')
  );
  const { userViewPreference, updatePreferences } = useUserViewPreferenceUtils(
    ScreenNameEnums.AGENT_AUDIENCE
  );

  const { pageNo = 1, pageSize = 20 } = userViewPreference;

  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchAudience, audienceResponse] = useLazyGetAgentAudienceQuery();
  const [updateAudience, updateResponse] = useUpdateAgentAudienceMutation();
  const [excludedAudience, setExcludedAudience] = useState(false);
  const [selectionView, setSelectionView] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [columnConfig, setColumnConfig] = useState(initialColumnConfig);
  const searchText = useAppSelector(getSearchKey);
  const isSearchActive = useAppSelector(getSearchActive);

  const getAudience = ({ searchText }: { searchText?: string }) => {
    fetchAudience({
      sellerWorkspaceId: workspaceId,
      excludedAudience,
      pageNo,
      pageSize,
      searchKey: searchText,
    });
  };

  const handleKeyEnter = () => {
    updatePreferences({ pageNo: 1 });
    getAudience({ searchText });
  };

  useEffect(() => {
    if (updateResponse.isUninitialized || !isSearchActive) getAudience({});
  }, [
    pageNo,
    pageSize,
    excludedAudience,
    updateResponse.isUninitialized,
    isSearchActive,
  ]);

  useEffect(() => {
    if (updateResponse.isSuccess) {
      setSelectionView(false);
      setSelectedIds([]);
      updateResponse.reset();
    }
  }, [updateResponse.isSuccess]);

  const handleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((x) => x !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const getRowCellDataMap = (data: AudienceCustomer[]) => {
    return data.map(
      (
        {
          id,
          companyName,
          name,
          phone,
          isActive,
          distributorCode,
          customer_segment = [],
          routes = [],
        },
        index
      ) => {
        const isChecked = selectedIds.includes(id);
        const segmentsChips: ChipsListItem[] =
          customer_segment.length > 0
            ? customer_segment.map((segment) => ({
                backgroundColor: '#F5F5F5',
                color: '#000',
                text: segment.channelName,
              }))
            : [
                {
                  backgroundColor: 'transparent',
                  color: '#000',
                  text: 'N.A',
                },
              ];

        const routeChips: ChipsListItem[] =
          routes.length > 0
            ? routes.map((segment) => ({
                backgroundColor: '#F5F5F5',
                color: '#000',
                text: segment.channelName,
              }))
            : [
                {
                  backgroundColor: 'transparent',
                  color: '#000',
                  text: 'N.A',
                },
              ];

        return {
          checkBox: selectionView ? (
            <div onClick={() => handleSelect(id)}>
              <img
                src={
                  isChecked
                    ? SHARED_SVGS.CheckBoxBlueSVG
                    : SHARED_SVGS.CheckBoxDefault
                }
                alt=""
                style={{ height: 15, width: 15 }}
              />
            </div>
          ) : null,
          sno: (
            <span className="primary-font-regular">
              {(pageNo - 1) * pageSize + index + 1}
            </span>
          ),
          customer: (
            <ZoCustomerDetails
              customer={{
                id,
                companyName,
                customerName: name || 'N/A',
                mobileNumber: phone || '+91 XXXXX XXXXX',
                isLocked: isActive === 0,
              }}
              index={index}
              onClick={() => {}}
            />
          ),
          customerCode: (
            <span className="primary-font-regular">{distributorCode}</span>
          ),
          routes: <Chips tags={routeChips} fontSize="12px" />,
          segments: <Chips tags={segmentsChips} fontSize="12px" />,
          status: (
            <Chips
              tags={
                excludedAudience
                  ? [
                      {
                        text: 'Excluded',
                        color: '#DD360C',
                        backgroundColor: '#FCEBE7',
                      },
                    ]
                  : [
                      {
                        text: 'Active',
                        color: '#1E855A',
                        backgroundColor: '#CCEFE0',
                      },
                    ]
              }
              fontSize="12px"
            />
          ),
        };
      }
    );
  };

  const onSelectPage = (pageSize: number) => {
    updatePreferences({ pageSize, pageNo: 1 });
  };

  const onSetSelection = () => {
    setSelectionView(!selectionView);
    setColumnConfig((prev) => ({
      ...prev,
      checkBox: {
        ...prev?.checkBox,
        isCheckboxField: !selectionView,
      },
    }));
  };

  const onExcludeAction = () => {
    updateAudience({
      sellerWorkspaceId: workspaceId,
      exclude: !excludedAudience,
      inviteIds: selectedIds,
    });
  };

  const switchView = () => {
    setExcludedAudience(!excludedAudience);
    setSelectionView(false);
    setColumnConfig((prev) => ({
      ...prev,
      checkBox: {
        ...prev?.checkBox,
        isCheckboxField: false,
      },
    }));
    setSelectedIds([]);
  };

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length === audienceResponse?.data?.customers?.length
        ? SHARED_SVGS.CheckBoxBlueSVG
        : selectedIds?.length > 0
        ? SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      if (selectedIds?.length > 0) {
        setSelectedIds([]);
      } else {
        setSelectedIds(
          audienceResponse?.data?.customers?.map(({ id }) => id) || []
        );
      }
    },
  };

  const columns = useReactTableCell(
    columnConfig,
    () => {},
    '',
    () => {},
    undefined,
    () => {},
    checkboxData
  );

  return (
    <div className="agent-audience">
      <CustomHeader
        left={[]}
        right={['search', 'break', 'other', 'break', 'pagination']}
        pagination={{
          startRecord: audienceResponse?.data?.startRecord,
          endRecord: audienceResponse?.data?.endRecord,
          totalRecords: audienceResponse?.data?.totalCount,
          setPageNo: (number) => {
            updatePreferences({ pageNo: number });
          },
          pageNo: pageNo,
          lastPage: Math.ceil(audienceResponse?.data?.totalCount / pageSize),
          pageSize: pageSize,
          setPageSize: onSelectPage,
        }}
        search={{
          handleKeyEnter: handleKeyEnter,
          renderSearchCard: () => null,
          searchData: audienceResponse?.data?.customers ?? [],
          showSearchCard: false,
          isLoading: audienceResponse?.isLoading,
          showEnterIcon: true,
          placeholderText:
            'Search by Customer Name, Customer Code, Mobile Number',
        }}
        extraJSXElements={[
          <div className="exclude-include-btn" onClick={onSetSelection}>
            <SHARED_SVGS.MinusComponent height={20} width={20} />
            <span className="primary-font-semibold">
              {excludedAudience ? 'Include' : 'Exclude'}
            </span>
          </div>,
          <div className="split-line" />,
          <div className="exclude-include-switch primary-font-regular">
            <span>Included</span>
            <ZoSwitch
              checked={excludedAudience}
              onClick={switchView}
              color="#2ABB7F"
            />
            <span>Excluded</span>
          </div>,
        ]}
      />
      <div className="agent-audience-view">
        {audienceResponse?.isFetching || audienceResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(audienceResponse?.data?.customers || [])}
            overrideCellWidth={true}
          />
        )}
      </div>
      {selectionView && (
        <AudienceFooter
          selectedCount={selectedIds.length}
          onClearSelection={() => setSelectedIds([])}
          onAction={onExcludeAction}
          isExclude={!excludedAudience}
        />
      )}
    </div>
  );
};
