import { ProductTitleWithImage } from '@zonofi/commerce-common';
import { getFormattedAmount } from '@zonofi/common';
import {
  AppliedSmartFilterView,
  EmptyView,
} from '@zonofi/seller-design-system';
import {
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
  TreeInputItemOptions,
} from '@zonofi/seller-rtk-store';
import {
  AllInclusiveTable,
  Avatar,
  colors,
  CustomHeader,
  globalStyles,
  SHARED_SVGS,
  TableSkeleton,
  Tag,
} from '@zonofi/shared';
import { DrawerWrapperNew, GetString } from '@zonofi/zo-components';

interface SearchSelectProductDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  columns: any;
  customersListResponse: any;
  setPageNo: React.Dispatch<React.SetStateAction<number>>;
  pageNo: number;
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  assignedCustomerIds?: string[];
  getStatus: (status: number | undefined) => {
    text: string;
    bgColor: string;
    fontColor: string;
  };
  onChange: (key: string, val: any) => void;
  customersIds?: string[];
  searchAddCustomers: () => void;
  isMappingLoading: boolean;
}

export const SearchSelectProductDrawer: React.FC<
  SearchSelectProductDrawerProps
> = ({
  drawerOpen,
  onClose,
  columns,
  customersListResponse,
  setPageNo,
  pageNo,
  pageSize,
  setPageSize,
  assignedCustomerIds,
  getStatus,
  onChange,
  customersIds,
  searchAddCustomers,
  isMappingLoading,
}) => {

  const getProductData = (productList: any[]) => {
    return productList?.map((item) => ({
      productTitle: {
        title: (
          <ProductTitleWithImage
            product={item.productVariants[0]}
            onClick={() => {}}
          />
        ),
        image: (
          <img
            src={
              assignedCustomerIds?.includes(item.id)
                ? SHARED_SVGS.ChechBoxGreySVG
                : item?.isActive === 0
                ? SHARED_SVGS.NeutralGrey
                : customersIds?.includes(item.id)
                ? SHARED_SVGS.CheckBoxBlueSVG
                : SHARED_SVGS.UncheckedBox
            }
            width={'15px'}
            height={'15px'}
            style={{
              paddingLeft: '4px',
              paddingRight: '12px',
              cursor:
                assignedCustomerIds?.includes(item.id) || item?.isActive === 0
                  ? 'default'
                  : 'pointer',
            }}
            onClick={() => {
              if (
                !assignedCustomerIds?.includes(item.id) &&
                item?.isActive === 1
              ) {
                customersIds?.some((id) => item.id === id)
                  ? onChange(
                      'draftCustomerIds',
                      customersIds?.filter((x) => x !== item?.id)
                    )
                  : onChange('draftCustomerIds', [...customersIds, item?.id]);
              }
            }}
          />
        ),
      },
      status: (
        <Tag
          style={{
            backgroundColor: item?.productVariants?.[0]?.enabled
              ? colors.middleGreen.opacity10
              : colors.persianRed.opacity10,
            text: item?.productVariants?.[0]?.enabled
              ? colors.munsellGreen.primary
              : colors.venetianRed.color,
            borderColor: colors.transparent.color,
            borderRadius: 4,
          }}
          label={item.productVariants[0]?.enabled ? 'ACTIVE' : 'INACTIVE'}
          borderless={true}
          letterSpacing={true}
        />
      ),
      scheme: item?.productVariants?.[0]?.promotions?.[0]?.promotion ?? '-',
      price: getFormattedAmount(Number(item.productVariants[0]?.PTR) / 100),
    }));

    return [];
  };

  const renderColseIcon = () => (
    <div
      className="create-campaign-drawer-header-coin-close-btn"
      style={{ ...globalStyles.mR14 }}
    >
      <SHARED_SVGS.CloseCross
        onClick={() => onClose()}
        style={{ width: '16px', height: '16px', cursor: 'pointer' }}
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
      <div className="search-select-customer-drawer">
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
              text: 'Search and select customers',
              fontSize: 14,
            }}
            subHeading={{
              text: 'Search customers and add to the campaign ',
              fontSize: 12,
            }}
            pagination={{
              startRecord: customersListResponse?.data?.startRecord || 0,
              endRecord: customersListResponse?.data?.endRecord || 0,
              totalRecords: customersListResponse?.data?.totalCount || 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(
                (customersListResponse?.data?.totalCount || 0) / pageSize
              ),
              setPageSize: setPageSize,
              pageSize: pageSize,
            }}
            actionJsxElement={renderColseIcon()}
            // SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
            search={{
              searchActiveScreen: 'campaignAddCustomers',
              placeholderText: 'Search by Firm Name',
            }}
            SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.divisions,
                // ListInputItemOptions.groups,
                ListInputItemOptions.customerStatus,
                ListInputItemOptions.onboardingStatus,
              ],
              treeInputItemOptions: [
                TreeInputItemOptions.threadRoutes,
                TreeInputItemOptions.threadSegments,
              ],
              stringInputItemOptions: [
                StringInputItemOptions.customerCode,
                StringInputItemOptions.mobileNumber,
              ],
            }}
          />
        </div>
        <AppliedSmartFilterView />

        <div
          style={{
            margin: '12px 16px',
            height: '90%',
            backgroundColor: '#FFF',
          }}
        >
          {customersListResponse?.isLoading ? (
            <div style={{ flex: 1, display: 'flex' }}>
              <TableSkeleton columnCount={3} />
            </div>
          ) : customersListResponse?.data?.customers?.length === 0 ? (
            <EmptyView header={'Customer not found'} image={''} />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getProductData(
                customersListResponse?.data?.customers ?? []
              )}
              wrapperClassName={'fixActionColumn custom-table'}
              overrideCellWidth={true}
              customStyles={{
                borderTop: '1px solid #EEEFF2',
                borderBottom: '1px solid #EEEFF2',
              }}
            />
          )}
        </div>
      </div>
      <CustomerSearchFooter
        selectedIds={customersIds ?? []}
        searchAddCustomers={searchAddCustomers}
        isMappingLoading={isMappingLoading}
        assignedCustomerIds={assignedCustomerIds ?? []}
      />
    </DrawerWrapperNew>
  );
};
