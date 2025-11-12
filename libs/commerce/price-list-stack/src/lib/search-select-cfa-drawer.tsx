import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
} from '@zonofi/seller-design-system';
import React from 'react';
import {
  AllInclusiveTable,
  LightTooltip,
  SHARED_SVGS,
  TableSkeleton,
  globalStyles,
} from '@zonofi/shared';
import {
  DrawerWrapperNew,
  GetString,
  ZoCustomerDetails,
} from '@zonofi/zo-components';
import {
  PriceListState,
  Location,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import './search-select-cfa-drawer.scss';
import { CfaSearchFooter } from './cfa-search-footer';
interface SearchSelectCfaDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  columns: any;
  cfaData: {
    data: Location[];
    isLoading: boolean;
    isError: boolean;
  };
  startRecord: number;
  endRecord: number;
  totalCount: number;
  setPageNo: (val: number) => void;
  pageNo: number;
  pageSize: number;
  setPageSize: (val: number) => void;
  onChange: (key: string, val: any) => void;
  searchAddCfa: () => void;
  isMappingLoading: boolean;
  onSearchSelectEnter: () => void;
  handleSearchSelectCancelSearch: () => void;
  priceListData: PriceListState;
}

export const SearchSelectCfaDrawer: React.FC<SearchSelectCfaDrawerProps> = ({
  drawerOpen,
  onClose,
  columns,
  cfaData,
  setPageNo,
  pageNo,
  pageSize,
  setPageSize,
  onChange,
  searchAddCfa,
  isMappingLoading,
  onSearchSelectEnter,
  handleSearchSelectCancelSearch,
  priceListData,
  startRecord,
  endRecord,
  totalCount,
}) => {
  const getCfsData = (cfaList: Location[]) => {
    return cfaList?.map((item, index) => {
      return {
        cfaName: {
          title: (
            <ZoCustomerDetails
              customer={{
                id: item?.id,
                companyName:
                  item?.supplierName && item?.supplierName.length > 26 ? (
                    <LightTooltip
                      title={item?.supplierName ?? '-'}
                      placement="bottom"
                    >
                      <GetString
                        text={
                          item?.supplierName?.length > 26
                            ? `${item?.supplierName?.slice(0, 26)}...`
                            : (item?.supplierName ?? '-')
                        }
                        fontColor="#262626"
                      />
                    </LightTooltip>
                  ) : (
                    (item?.supplierName ?? '-')
                  ),
                customerName: item?.fulfillmentLocationCode || 'N/A',
                mobileNumber: '',
                address: '',
                invitationNotSent: false,
                invitationSent: false,
                newEntry: false,
                isLocked: false,
              }}
              index={index}
              onClick={() => {}}
            />
          ),
          image: (
            <img
              src={
                priceListData?.cfaIds?.some((id) => item.id === id)
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.UncheckedBox
              }
              width={'15px'}
              height={'15px'}
              style={{
                paddingLeft: '4px',
                paddingRight: '12px',
                cursor: 'pointer',
              }}
              onClick={() => {
                if (priceListData?.cfaIds?.some((id) => item.id === id)) {
                  onChange(
                    'cfaIds',
                    priceListData?.cfaIds?.filter((x) => x !== item?.id)
                  );
                  onChange(
                    'draftCfaData',
                    priceListData?.draftCfaData?.filter(
                      (x) => x.cfaId !== item?.id
                    )
                  );
                } else {
                  onChange('cfaIds', [
                    ...(priceListData?.cfaIds ? priceListData?.cfaIds : []),
                    item?.id,
                  ]);
                  onChange('draftCfaData', [
                    ...(priceListData?.draftCfaData
                      ? priceListData?.draftCfaData
                      : []),
                    {
                      cfaId: item?.id,
                      cfaName: item?.supplierName,
                      cfaCode: item?.fulfillmentLocationCode,
                      city: `${item?.cityName}, ${item?.stateName}`,
                      mobile: item?.phone,
                      pinCode: item?.postalCode,
                    },
                  ]);
                }
              }}
              alt=""
            />
          ),
        },
        mobileNo: item?.phone ?? '-',
        cityAndState: `${item?.cityName}, ${item?.stateName}`,
        pincode: item?.postalCode ?? '-',
        action: null,
      };
    });
  };

  const renderColseIcon = () => (
    <div
      className="create-campaign-drawer-header-coin-close-btn"
      style={{ ...globalStyles.mR14 }}
    >
      <img
        src={SHARED_SVGS.CrossIcon}
        onClick={() => onClose()}
        style={{ width: '20px', height: '20px', cursor: 'pointer' }}
      />
    </div>
  );

  return (
    <DrawerWrapperNew
      width="auto"
      open={drawerOpen}
      onClose={onClose}
      variant="default"
    >
      <div className="search-select-cfa-drawer">
        <div
          style={{
            height: 60,
            backgroundColor: '#fff',
            display: 'flex',
            alignItems: 'center',
            paddingLeft: 16,
            paddingRight: 16,
          }}
        >
          <CustomHeader
            left={['action', 'heading']}
            right={['search', 'filter', 'break', 'pagination']}
            heading={{
              text: 'Search and select cfa',
              fontSize: 14,
            }}
            subHeading={{
              text: 'Search cfa and add to the campaign ',
              fontSize: 12,
            }}
            pagination={{
              startRecord: startRecord || 0,
              endRecord: endRecord || 0,
              totalRecords: totalCount || 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil((totalCount || 0) / pageSize),
              setPageSize: setPageSize,
              pageSize: pageSize,
            }}
            actionJsxElement={renderColseIcon()}
            search={{
              searchActiveScreen: 'addPriceListCfa',
              placeholderText: 'Search by Firm Name',
              handleKeyEnter: onSearchSelectEnter,
              showEnterIcon: true,
              onCancelSearch: handleSearchSelectCancelSearch,
            }}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.cfaStatus,
                ListInputItemOptions.states,
              ],
            }}
          />
        </div>
        <AppliedSmartFilterView />

        <div
          style={{
            margin: '12px 16px',
            flex: 1,
            ...globalStyles.displayFlex,
            ...globalStyles.flexColumn,
            overflow: 'hidden',
            backgroundColor: '#FFF',
          }}
        >
          {cfaData?.isLoading ? (
            <div style={{ flex: 1, display: 'flex', minHeight: '100%' }}>
              <TableSkeleton columnCount={3} />
            </div>
          ) : cfaData?.data.length === 0 ? (
            <EmptyView header={'Customer not found'} image={''} />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getCfsData(cfaData?.data ?? [])}
              wrapperClassName={'fixActionColumn custom-table'}
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
              }}
            />
          )}
        </div>
        <CfaSearchFooter
          selectedIds={priceListData?.cfaIds ?? []}
          setSelectedIds={(ids) => {
            onChange('cfaIds', ids);
          }}
          searchAddcfa={searchAddCfa}
          isMappingLoading={isMappingLoading}
          assignedcfaIds={[]}
        />
      </div>
    </DrawerWrapperNew>
  );
};
