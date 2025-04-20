import React from 'react';
import { ProductTitleWithImage } from '@zonofi/commerce-common';

import { getFormattedAmount } from '@zonofi/common';
import {
  AppliedSmartFilterView,
  CustomHeader,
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
  globalStyles,
  SHARED_SVGS,
  TableSkeleton,
  Tag,
} from '@zonofi/shared';
import { DrawerWrapperNew, GetString } from '@zonofi/zo-components';
import { CustomerSearchFooter } from '../sections/search-footer';

interface SearchSelectProductDrawerProps {
  drawerOpen: boolean;
  onClose: () => void;
  columns: any;
  productsListResponse: any;
  setPageNo: React.Dispatch<React.SetStateAction<number>>;
  pageNo: number;
  pageSize: number;
  setPageSize: React.Dispatch<React.SetStateAction<number>>;
  productsIds?: string[];
  getStatus: (status: number | undefined) => {
    text: string;
    bgColor: string;
    fontColor: string;
  };
  onChange: (key: string, val: any) => void;
  draftProductIds?: string[];
  searchAddProduct: () => void;
  isMappingLoading: boolean;
}

export const SearchSelectProductDrawer: React.FC<
  SearchSelectProductDrawerProps
> = ({
  drawerOpen,
  onClose,
  columns,
  productsListResponse,
  setPageNo,
  pageNo,
  pageSize,
  setPageSize,
  productsIds,
  getStatus,
  onChange,
  draftProductIds,
  searchAddProduct,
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
              productsIds?.includes(
                item.productVariants?.[0]?.id.toString()
              ) || !item?.productVariants?.[0]?.enabled
                ? SHARED_SVGS.ChechBoxGreySVG
                : draftProductIds?.includes(item.productVariants[0]?.id?.toString())
                ? SHARED_SVGS.CheckBoxBlueSVG
                : SHARED_SVGS.UncheckedBox
            }
            width={'15px'}
            height={'15px'}
            style={{
              paddingLeft: '4px',
              paddingRight: '12px',
              cursor:
                productsIds?.includes(
                  item.productVariants?.[0]?.id.toString()
                ) || !item?.productVariants?.[0]?.enabled
                  ? 'default'
                  : 'pointer',
            }}
            onClick={() => {
              if (
                !productsIds?.includes(
                  item.productVariants?.[0]?.id.toString()
                ) &&
                item?.productVariants?.[0]?.enabled
              ) {
               
                draftProductIds?.some(
                  (id) => item.productVariants?.[0]?.id.toString() === id
                
                )
                  ? onChange(
                      'draftProductIds',
                      draftProductIds?.filter(
                        (x) => x !== item?.productVariants?.[0]?.id.toString()
                      )
                    )
                  : onChange('draftProductIds', [
                      ...draftProductIds,
                      item?.productVariants?.[0]?.id.toString(),
                    ]);
              }
              // if (
              //   !productsIds?.includes(item.id) &&
              //   item?.isActive === 1
              // ) {
              //   draftProductIds?.some((id) => item.id === id)
              //     ? onChange(
              //         'draftCustomerIds',
              //         draftProductIds?.filter((x) => x !== item?.id)
              //       )
              //     : onChange('draftCustomerIds', [...draftProductIds, item?.id]);
              // }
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
            left={['heading']}
            right={['search', 'filter', 'break', 'pagination']}
            heading={{
              text: 'Search and select Products',
              fontSize: 14,
            }}
            subHeading={{
              text: 'Search products and add to the campaign ',
              fontSize: 12,
            }}
            pagination={{
              startRecord: productsListResponse?.data?.startRecord || 0,
              endRecord: productsListResponse?.data?.endRecord || 0,
              totalRecords: productsListResponse?.data?.total || 0,
              setPageNo: setPageNo,
              pageNo: pageNo,
              lastPage: Math.ceil(
                (productsListResponse?.data?.total || 0) / pageSize
              ),
              setPageSize: setPageSize,
              pageSize: pageSize,
            }}
            search={{
              placeholderText: 'Search by Product Name',
              searchActiveScreen: 'addCampaignProducts',
            }}
            filter={{
              stringInputItemOptions: [
                StringInputItemOptions.skuCode,
                // StringInputItemOptions.composition,
              ],
              listInputItemOptions: [
                ListInputItemOptions.activeStatus,
                ListInputItemOptions.divisions,
                ListInputItemOptions.categories,
                // ListInputItemOptions.collections,
                // ListInputItemOptions.cfaInventory,
                // ListInputItemOptions.stockLevel,
                ListInputItemOptions.cfa,
                ListInputItemOptions.schemeType,
              ],
              sales: true,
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
          {productsListResponse?.isLoading ? (
            <div style={{ flex: 1, display: 'flex' }}>
              <TableSkeleton columnCount={3} />
            </div>
          ) : productsListResponse?.data?.products?.length === 0 ? (
            <EmptyView header={'Customer not found'} image={''} />
          ) : (
            <AllInclusiveTable
              columns={columns}
              data={getProductData(productsListResponse?.data?.products ?? [])}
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
        selectedIds={draftProductIds ?? []}
        searchAddCustomers={searchAddProduct}
        isMappingLoading={isMappingLoading}
        assignedCustomerIds={productsIds ?? []}
        productScreen={true}
      />
    </DrawerWrapperNew>
  );
};
