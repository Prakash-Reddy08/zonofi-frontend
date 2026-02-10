import {
  AppliedSmartFilterView,
  CustomHeader,
  CustomerKebabMenu,
  SelectItemTag,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  CustomFooter,
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import { CampaignDetails, PublishStatus } from '@zonofi/seller-rtk-store';
import { DualButton, GetString } from '@zonofi/zo-components';
import { useAudienceList } from '../hooks/useAudience';
import React from 'react';
import moment from 'moment';
import { SearchSelectAudienceDrawer } from '../views/search-select-audience-drawer';
import { PublishCampaignPayload } from '../hooks/useCampaignDetail';
import { CreateCampaignDropdown } from '../../create-campaigns/views/create-campaign-dropdown';
import { DetailsDrawerData } from '../hooks/useCampaignDetail';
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
  onClickPublish: (data: PublishCampaignPayload) => void;
  setDetailsDrawerData?: React.Dispatch<
    React.SetStateAction<DetailsDrawerData>
  >;
  // onClickPublish: (sendNow: any, ids: string[]) => void;
}

export const CampaignAudience: React.FC<CampaignAudienceProps> = ({
  campaignDetails,
  onAddCustomers,
  onAddAudience,
  openAudienceDrawer,
  setOpenAudienceDrawer,
  setWarningModal,
  onClickPublish,
  setDetailsDrawerData,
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
    allCustomerSelection,
    setAllCustomerSelection,
    isHovered,
    setIsHovered,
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
    return audienceType === 'Customers' ? (
      <CreateCampaignDropdown
        setOpenUploadDrawer={() => {
          setDetailsDrawerData &&
            setDetailsDrawerData((prevState) => ({
              ...prevState,
              openCustomerUploadDrawer: true,
            }));
          onAddCustomers();
        }}
        selectAndSearchClick={() => {
          setDetailsDrawerData &&
            setDetailsDrawerData((prevState) => ({
              ...prevState,
              openCustomersDrawer: true,
            }));
          onAddCustomers();
        }}
        type={'Customer'}
      />
    ) : (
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
          onAddAudience();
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
                if (allCustomerSelection) {
                  setAllCustomerSelection(false);
                  const updatePageIds = currentPageIds?.filter(
                    (each) => each !== id
                  );
                  setSelectedIds(updatePageIds);
                } else {
                  if (selectedIds?.includes(id)) {
                    setSelectedIds(selectedIds?.filter((x) => x !== id));
                  } else {
                    setSelectedIds([...selectedIds, id]);
                  }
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
                  allCustomerSelection
                    ? SHARED_SVGS.CheckBoxBlueSVG
                    : selectedIds?.includes(id)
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
              height={'auto'}
              width={
                audienceType === 'Dynamic Algo' ||
                audienceType === 'Dynamic Rule'
                  ? '240px'
                  : '200px'
              }
            />
          </div>
        ),
      };
    });
  };

  const renderDownlodAction = () => {
    return (
      <div
        style={{
          ...globalStyles.mT3,
          cursor: 'pointer',
          display: 'inline-block',
          background: isHovered ? '#EBF6FD' : 'transparent',
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CustomSvg
          svg={SHARED_SVGS.DownloadComponent}
          height={24}
          width={24}
          colors={{
            fill: isHovered ? '#32A7E8' : '#262626',
          }}
          style={{
            ...globalStyles.m12,
            cursor: 'pointer',
          }}
          onClick={() => {}}
        />
      </div>
    );
  };

  console.log('audienceType', audienceType);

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
      <span style={{ marginBottom: '10px' }}>
        {(selectedIds?.length > 0 || allCustomerSelection) && (
          <SelectItemTag
            totalCount={totalRecords ?? 0}
            count={selectedIds?.length ?? 0}
            text={
              allCustomerSelection
                ? 'customers are selected.'
                : 'customer on this page are selected.'
            }
            variant={'customers'}
            isSelectedAll={allCustomerSelection}
            onClearAction={() => {
              if (allCustomerSelection) {
                setSelectedIds([]);
                setAllCustomerSelection(false);
              } else {
                setAllCustomerSelection(true);
              }
            }}
          />
        )}
      </span>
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

      {(selectedIds?.length > 0 || allCustomerSelection) && (
        <CustomFooter
          customInnerStyles={{
            paddingLeft: 16,
            paddingRight: 16,
            paddingTop: 8,
            paddingBottom: 8,
          }}
          customStyles={{ position: 'absolute', bottom: 0 }}
          // position=''
          marginLeft={'0px'}
          left={
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <GetString
                text={`${
                  allCustomerSelection ? 'All' : selectedIds?.length
                } ${audienceType} Selected`}
                fontColor="#FFFFFF"
                fontSize="14px"
                fontStyle="regular"
                style={{ marginRight: 6 }}
              />
              <div
                onClick={() => {
                  setSelectedIds([]);
                  setAllCustomerSelection(false);
                }}
                style={{ cursor: 'ponter' }}
              >
                <GetString
                  text={'Clear Selection'}
                  fontColor="#DD360C"
                  fontSize="14px"
                  fontStyle="regular"
                  style={{
                    cursor: 'pointer',
                  }}
                />
              </div>
            </div>
          }
          right={
            <div className="custom-footer-container">
              <DualButton
                primary={{
                  text: `${
                    selectedIds?.length === data?.length || allCustomerSelection
                      ? ' Remove All'
                      : ' Remove'
                  }`,
                  styles: { fontWeight: '600' },
                  onClick: () => {
                    setWarningModal({
                      open: true,
                      heading: `${
                        selectedIds?.length === data?.length ||
                        allCustomerSelection
                          ? `Delete ${
                              allCustomerSelection
                                ? totalRecords
                                : selectedIds?.length
                            } ${audienceType}`
                          : `Delete ${audienceType}`
                      }`,
                      description: `${
                        allCustomerSelection
                          ? totalRecords
                          : selectedIds?.length
                      } ${audienceType} will be removed from the campaign`,
                      onClick: () => {
                        onDeleteCampaignAudience(selectedIds);
                        setSelectedIds([]);
                      },
                    });
                  },
                  disabled: false,
                  backgroundColor: '#DD360C',
                  width: '122px',
                  fontColor: 'white',
                  border: '1px solid #DD360C',
                  borderRadius: '4px',
                  height: '44px',

                  icon: (
                    <SHARED_SVGS.MinusComponent
                      color={'white'}
                      height={20}
                      width={20}
                    />
                  ),
                }}
                secondary={{
                  text: 'Resend Campaign',
                  onClick: () => {
                    onClickPublish({
                      sendAll: true,
                      ...(audienceType === 'Customers'
                        ? { customerIds: selectedIds }
                        : {}),
                      ...(audienceType === 'Dynamic Algo' ||
                      audienceType === 'Dynamic Rule'
                        ? { segmentIds: selectedIds }
                        : {}),
                      ...(audienceType === 'Routes' ||
                      audienceType === 'Segments'
                        ? { customerGroupIds: selectedIds }
                        : {}),
                    });
                    setSelectedIds([]);
                  },
                  disabled: false,
                  backgroundColor: '#32A7E8',
                  width: '183px',
                  height: '44px',
                  borderRadius: '4px',
                  icon: (
                    <img
                      src={SHARED_SVGS?.VectorIcon}
                      alt="vectorIcon"
                      style={{ marginRight: '4px' }}
                    />
                  ),
                }}
              />
            </div>
          }
        />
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
