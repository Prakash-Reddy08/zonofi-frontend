import {
  AppliedSmartFilterView,
  CustomHeader,
  CustomerKebabMenu,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import { CampaignDetails } from '@zonofi/seller-rtk-store';
import { GetString } from '@zonofi/zo-components';
import { useAudienceList } from '../hooks/useAudience';
import React from 'react';
import moment from 'moment';
import { SearchSelectAudienceDrawer } from '../views/search-select-audience-drawer';

interface CampaignAudienceProps {
  campaignDetails?: CampaignDetails;
  onAddCustomers: () => void;
  onAddAudience: () => void;
  setOpenAudienceDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openAudienceDrawer: boolean;
  setWarningModal: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      heading: string;
      description: string;
      onClick: () => void;
    }>
  >;
}

export const CampaignAudience: React.FC<CampaignAudienceProps> = ({
  campaignDetails,
  onAddCustomers,
  onAddAudience,
  openAudienceDrawer,
  setOpenAudienceDrawer,
  setWarningModal,
}) => {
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
    data,
    isEmpty,
    columns,
    audienceType,
    audienceIds,
    setAudienceIds,
    onSearchAddAudience,
    isAudienceMaping,
    onDeleteCampaignAudience,
  } = useAudienceList({ campaignDetails, setOpenAudienceDrawer });

  const optionsAction = [
    {
      text: `Remove ${audienceType}`,
      icon: SHARED_SVGS?.TrashIcon,
      onClick: (item: any) => {
        setWarningModal({
          open: true,
          heading: `Delete ${audienceType}`,
          description: `${item?.name} will be removed from the campaign`,
          onClick: () => {
            onDeleteCampaignAudience([item?.id]);
          },
        });
      },
    },
  ];

  const renderAddButton = () => {
    return (
      <div
        style={{
          maxHeight: 32,
          borderRadius: 4,
          border: '1px solid #32A7E8',
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenter,
          padding: '6px 12px',
          margin: '0px, 4px',
          cursor: 'pointer',
        }}
        onClick={() => {
          if (audienceType === 'Customers') {
            onAddCustomers();
          } else {
            onAddAudience();
          }
        }}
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
          &nbsp;&nbsp;Add {audienceType}&nbsp;&nbsp;
        </div>
      </div>
    );
  };

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const getTableData = () => {
    return data?.map((item, index) => {
      const id =
        item?.dynamicSegmentId ??
        item?.customerGroupId ??
        item?.customerId ??
        '';
      return {
        sNo: {
          title: (index + (startRecord || 1))?.toString(),
          image: (
            <div
              onClick={() => {
                if (selectedIds?.includes(id)) {
                  setSelectedIds(selectedIds?.filter((x) => x !== id));
                } else {
                  setSelectedIds([...selectedIds, id]);
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
                cursor: 'pointer',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
              }}
            >
              <img
                src={
                  selectedIds?.includes(id)
                    ? SHARED_SVGS.CheckBoxBlueSVG
                    : SHARED_SVGS.CheckBoxDefault
                }
                style={{
                  height: 15,
                  width: 15,
                }}
                alt=""
              />
            </div>
          ),
          isHyperLink: false,
          navigate: () => {},
          textOverflowLimit: 20,
          containerStyle: { marginVertical: 12 },
        },
        addedDate: item?.createdAt
          ? moment(item?.createdAt).format('DD/MM/YYYY')
          : '-',
        name: item?.name,
        actions: (
          <div>
            <CustomerKebabMenu
              options={optionsAction}
              CamId={id}
              item={{ name: item?.name, id }}
            />
          </div>
        ),
      };
    });
  };

  const renderDownlodAction = () => {
    return (
      <CustomSvg
        svg={SHARED_SVGS.DownloadComponent}
        height={20}
        width={20}
        colors={{
          fill: '#000',
        }}
        style={{
          ...globalStyles.m12,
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
          heading={{
            text: `${data?.length} ${
              data?.length === 1
                ? audienceType?.split(' ')?.slice(0, -1)?.join(' ')
                : audienceType
            }`,
            fontSize: 16,
          }}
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
          extraJSXElements={[renderAddButton()]}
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
              ? { ...globalStyles.mB40, overflow: 'scroll' }
              : { overflow: 'scroll' }),
          }}
        >
          <AllInclusiveTable
            columns={columns}
            data={getTableData() || []}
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
      {openAudienceDrawer && (
        <SearchSelectAudienceDrawer
          drawerOpen={openAudienceDrawer}
          onClose={() => {
            setOpenAudienceDrawer(false);
          }}
          audienceIds={audienceIds}
          setAudienceIds={setAudienceIds}
          audienceType={audienceType}
          isMappingLoading={isAudienceMaping}
          searchAddAudiences={onSearchAddAudience}
          assignedAudienceIds={[]}
        />
      )}
    </div>
  );
};
