import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import { GetString } from '@zonofi/zo-components';
import { useAudienceList } from '../hooks/useAudience';
import React from 'react';

interface CampaignAudienceProps {}

export const CampaignAudience: React.FC<CampaignAudienceProps> = ({}) => {
  const {
    pageNo,
    pageSize,
    setPageSize,
    startRecord,
    endRecord,
    totalRecords,
    isLoading,
    isError,
    onCancelSearch,
    handleKeyEnter,
    getAudienceList,
    selectedIds,
    setSelectedIds,
    currentPageIds,
    setPageNo,
    columnData,
    isEmpty,
    columns,
  } = useAudienceList();

  const renderAddSegmentButton = () => {
    return (
      <div
        style={{
          maxWidth: 175,
          maxHeight: 32,
          borderRadius: 4,
          border: '1px solid #32A7E8',
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
          padding: '6px 12px',
          margin: '0px, 4px',
          cursor: 'pointer',
        }}
        onClick={() => {}}
      >
        <img
          alt="add-circle"
          src={SHARED_SVGS.AddCircle}
          width="20px"
          height="20px"
          style={{ marginTop: '2px' }}
        />
        <div
          style={{
            color: '#32A7E8',
            fontSize: 14,
          }}
          className="primary-font-bold"
        >
          &nbsp;&nbsp;Add Segments&nbsp;&nbsp;
        </div>
      </div>
    );
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const renderDownlodAction = () => {
    return (
      <CustomSvg
        svg={SHARED_SVGS.DownloadComponent}
        height={16}
        width={16}
        colors={{
          fill: '#000',
        }}
        style={{
          cursor: 'pointer',
        }}
        onClick={() => {}}
      />
    );
  };

  return (
    <div className="customer-products-list">
      <div style={{ ...globalStyles.pL16, ...globalStyles.pR16 }}>
        <CustomHeader
          left={['heading']}
          right={[
            'search',
            'calendar',
            'action',
            'other',
            'break',
            //@ts-ignore
            'pagination',
          ]}
          customHeight={60}
          heading={{ text: 'Customers', fontSize: 16 }}
          pagination={{
            startRecord: startRecord,
            endRecord: endRecord,
            totalRecords: totalRecords,
            setPageNo: setPageNo,
            pageNo: pageNo,
            lastPage: Math.ceil(totalRecords / pageSize),
            pageSize: pageSize,
            setPageSize: onSelectPage,
          }}
          actionJsxElement={renderDownlodAction()}
          iconSize={25}
          search={{
            searchActiveScreen: 'campaignCustomers',
            handleKeyEnter: handleKeyEnter,
            onCancelSearch: onCancelSearch,
            width: 278,
            borderColor: '#32A7E8',
            placeholderText: 'Search by firm, contact name',
          }}
          extraJSXElements={[renderAddSegmentButton()]}
        />
      </div>

      {<AppliedSmartFilterView />}
      {isLoading ? (
        <div style={{ width: '100%', display: 'flex' }}>
          <TableSkeleton columnCount={7} />
        </div>
      ) : isEmpty ? (
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexColAlCenterJcCenter,
          }}
        >
          <img
            src={SHARED_SVGS.CustomersIconNew}
            style={{ height: 180, width: 180 }}
          />
          <GetString
            text={'No Audience Found'}
            fontStyle={'semibold'}
            fontColor={'#626F86'}
            style={{
              textAlign: 'center',
            }}
          />
        </div>
      ) : (
        <div
          style={{
            ...(selectedIds && selectedIds.length > 0
              ? { ...globalStyles.mB40 }
              : {}),
          }}
        >
          <AllInclusiveTable
            columns={columns}
            data={columnData || []}
            overrideCellWidth={true}
            cellStyles={{
              verticalAlign: 'top',
              paddingTop: '12px',
              borderBottom: '1px solid #F0F0F0',
              backgroundColor: '#FCFCFC',
            }}
            wrapperClassName={'tour-campaign-customer-list'}
          />
        </div>
      )}
    </div>
  );
};
