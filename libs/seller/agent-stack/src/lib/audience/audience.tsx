import {
  AudienceCustomer,
  ListInputItemOptions,
  SiftScreenEnum,
  TreeInputItemOptions,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  Chips,
  ChipsListItem,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import { ZoCustomerDetails, ZoSwitch } from '@zonofi/zo-components';
import React from 'react';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { AudienceFooter } from './audience-footer';
import { useAudience } from './use-audience';

export const Audience: React.FC = () => {
  const {
    selectedIds,
    selectionView,
    handleSelect,
    audienceResponse,
    setPageNo,
    pageNo,
    pageSize,
    onSelectPage,
    handleKeyEnter,
    onSetSelection,
    excludedAudience,
    switchView,
    columns,
    setSelectedIds,
    onExcludeAction,
    onCloseSelection,
  } = useAudience();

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
              {audienceResponse?.data?.startRecord
                ? audienceResponse?.data?.startRecord + index
                : 1 + index}
            </span>
          ),
          customer: (
            <ZoCustomerDetails
              customer={{
                id,
                companyName,
                customerName: name || 'N/A',
                mobileNumber: phone || '+XXXXX XXXXX',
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

  return (
    <div className="agent-audience">
      <CustomHeader
        left={[]}
        right={['search', 'filter', 'break', 'other', 'break', 'pagination']}
        pagination={{
          startRecord: audienceResponse?.data?.startRecord ?? 0,
          endRecord: audienceResponse?.data?.endRecord ?? 0,
          totalRecords: audienceResponse?.data?.totalCount ?? 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(
            audienceResponse?.data?.totalCount ?? 0 / pageSize
          ),
          pageSize: pageSize,
          setPageSize: onSelectPage,
        }}
        search={{
          handleKeyEnter: handleKeyEnter,
          searchData: audienceResponse?.data?.customers ?? [],
          showSearchCard: false,
          isLoading: audienceResponse?.isLoading,
          showEnterIcon: true,
          placeholderText:
            'Search by Customer Name, Customer Code, Mobile Number',
        }}
        SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
        filter={{
          listInputItemOptions: [
            ListInputItemOptions.divisions,
            ListInputItemOptions.customerStatus,
            ListInputItemOptions.onboardingStatus,
          ],
          treeInputItemOptions: [
            TreeInputItemOptions.threadRoutes,
            TreeInputItemOptions.threadSegments,
          ],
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
      <AppliedSmartFilterView />
      <div className="agent-audience-view">
        {audienceResponse?.isFetching || audienceResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getRowCellDataMap(audienceResponse?.data?.customers || [])}
            overrideCellWidth={true}
            wrapperClassName={'fixActionColumn audience-list-view'}
          />
        )}
      </div>
      {selectionView && (
        <AudienceFooter
          selectedCount={selectedIds.length}
          onClearSelection={() => setSelectedIds([])}
          onAction={onExcludeAction}
          isExclude={!excludedAudience}
          onCloseSelection={onCloseSelection}
        />
      )}
    </div>
  );
};
