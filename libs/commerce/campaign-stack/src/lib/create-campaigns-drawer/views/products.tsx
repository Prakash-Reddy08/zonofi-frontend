import {
  AppliedSmartFilterView,
  CustomHeader,
  OfferTooltip,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  colors,
  SHARED_SVGS,
  TableSkeleton,
  Tag,
} from '@zonofi/shared';
import React from 'react';
import { useProductsList } from '../hooks/useProductsList';
import { getFormattedAmount } from '@zonofi/common';
import { EmptyView } from '@zonofi/commerce-design-system';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import {
  StringInputItemOptions,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { ProductTitleWithImage } from '@zonofi/commerce-common';

interface ProductsListProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
}
export const ProductsList: React.FC<ProductsListProps> = ({
  campaignData,
  onChange,
}) => {
  const { productsIds, assignedProductIds } = campaignData;
  const {
    columns,
    pageNo,
    pageSize,
    productsResponse,
    setPageNo,
    setPageSize,
    selectedCategoryId,
    setSelectedCategoryId,
  } = useProductsList({
    campaignData,
    onChange,
    assignedProductIds,
  });

  const getProductData = () => {
    if (productsResponse.isSuccess) {
      return productsResponse.data.products.map((item) => ({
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
                assignedProductIds?.includes(
                  item.productVariants?.[0]?.id.toString()
                ) || !item?.productVariants?.[0]?.enabled
                  ? SHARED_SVGS.ChechBoxGreySVG
                  : productsIds?.includes(
                      item.productVariants[0]?.id?.toString()
                    )
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.UncheckedBox
              }
              width={'15px'}
              height={'15px'}
              style={{
                paddingLeft: '4px',
                paddingRight: '12px',
                cursor:
                  assignedProductIds?.includes(
                    item.productVariants?.[0]?.id.toString()
                  ) || !item?.productVariants?.[0]?.enabled
                    ? 'default'
                    : 'pointer',
              }}
              onClick={() => {
                if (
                  !assignedProductIds?.includes(
                    item.productVariants?.[0]?.id.toString()
                  ) &&
                  item?.productVariants?.[0]?.enabled
                ) {
                  productsIds?.some(
                    (id) => item.productVariants?.[0]?.id.toString() === id
                  )
                    ? onChange(
                        'productsIds',
                        productsIds?.filter(
                          (x) => x !== item?.productVariants?.[0]?.id.toString()
                        )
                      )
                    : onChange('productsIds', [
                        ...productsIds,
                        item?.productVariants?.[0]?.id.toString(),
                      ]);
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
        price: getFormattedAmount(Number(item.productVariants[0]?.price) / 100),
      }));
    }

    return [];
  };
  return (
    <div className="campaign-products-list">
      <CustomHeader
        left={['heading']}
        right={['search', 'filter', 'break', 'pagination']}
        heading={{ text: 'Select Products', fontSize: 14 }}
        pagination={{
          startRecord: productsResponse?.data?.startRecord || 0,
          endRecord: productsResponse?.data?.endRecord || 0,
          totalRecords: productsResponse?.data?.total || 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil((productsResponse?.data?.total || 0) / pageSize),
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
      <AppliedSmartFilterView />
      {productsResponse.isLoading ? (
        <div style={{ height: '100vh', display: 'flex' }}>
          <TableSkeleton columnCount={3} />
        </div>
      ) : productsResponse.data?.products.length === 0 ? (
        <EmptyView header={'Product not found'} />
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getProductData() || []}
          overrideCellWidth={true}
          customStyles={{
            borderTop: '1px solid #EEEFF2',
            borderBottom: '1px solid #EEEFF2',
          }}
          wrapperClassName={'fixActionColumn custom-table'}
        />
      )}
    </div>
  );
};
