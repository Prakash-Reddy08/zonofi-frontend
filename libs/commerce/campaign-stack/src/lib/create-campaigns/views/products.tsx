import {
  AppliedSmartFilterView,
  CustomHeader,
  MultiToast,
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
import { CampaignDataProps } from '../CreateCampaigns';
import {
  StringInputItemOptions,
  ListInputItemOptions,
  dispatch,
  updateActionToastDataVisibility,
} from '@zonofi/seller-rtk-store';
import { ProductTitleWithImage } from '@zonofi/commerce-common';
import { SearchSelectProductsDrawer } from './search-select-products-drawer';
import { CreateCampaignDropdown } from './create-campaign-dropdown';
import { CreateCampaignEmptyProducts } from './create-campaign-empty-products';
import _ from 'lodash';

interface ProductsListProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  setOpenProductsDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openProductsDrawer: boolean;
  openProductUploadDrawer: boolean;
  setOpenProductUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
}
export const ProductsList: React.FC<ProductsListProps> = ({
  campaignData,
  onChange,
  setOpenProductsDrawer,
  openProductsDrawer,
  openProductUploadDrawer,
  setOpenProductUploadDrawer,
}) => {
  const { productsIds, assignedProductIds, draftProductIds } = campaignData;
  const {
    columns,
    pageNo,
    pageSize,
    productsResponse,
    setPageNo,
    setPageSize,
    selectedCategoryId,
    setSelectedCategoryId,
    productsData,
    campaignProductsResponse,
    searchAddPageSize,
    setSearchAddPageSize,
    searchAddPageNo,
    setSearchAddPageNo,
    actionToastData,
    isMappingLoading,
    searchAddProducts,
    parsedColumns,
  } = useProductsList({
    campaignData,
    onChange,
    assignedProductIds,
    setOpenProductsDrawer,
    openProductsDrawer,
    openProductUploadDrawer,
  });

  const getProductData = () => {
    if (productsResponse.isSuccess) {
      return campaignProductsResponse?.data?.data?.products?.map((item) => ({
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
                        //@ts-ignore
                        ...productsIds,
                        item?.productVariants?.[0]?.id.toString(),
                      ]);
                }
              }}
            />
          ),
        },
        scheme: item?.productVariants?.[0]?.promotions?.[0]?.promotion ?? '-',
        price: getFormattedAmount(Number(item.productVariants[0]?.price) / 100),
        packSize: item.productVariants[0]?.packSize ?? '1',
      }));
    }

    return [];
  };
  return (
    <div className="campaign-products-list">
      <CustomHeader
        left={['heading']}
        right={
          _.isEmpty(productsData)
            ? []
            : ['search', 'other', 'filter', 'break', 'pagination']
        }
        heading={{ text: 'Select Products', fontSize: 14 }}
        pagination={{
          startRecord: campaignProductsResponse?.data?.data?.startRecord || 0,
          endRecord: campaignProductsResponse?.data?.data?.endRecord || 0,
          totalRecords: campaignProductsResponse?.data?.data?.total || 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(
            (campaignProductsResponse?.data?.data?.total || 0) / pageSize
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
        extraJSXElements={[
          <CreateCampaignDropdown
            setOpenUploadDrawer={setOpenProductUploadDrawer}
            selectAndSearchClick={setOpenProductsDrawer}
            type={'Product'}
          />,
        ]}
      />
      <AppliedSmartFilterView />
      {campaignProductsResponse.isLoading ? (
        <div style={{ height: '100vh', display: 'flex' }}>
          <TableSkeleton columnCount={4} />
        </div>
      ) : campaignProductsResponse.data?.data?.products.length === 0 ? (
        <CreateCampaignEmptyProducts
          setOpenProductUploadDrawer={setOpenProductUploadDrawer}
          selectAndSearchProductsClick={setOpenProductsDrawer}
        />
      ) : (
        <AllInclusiveTable
          columns={parsedColumns}
          data={getProductData() || []}
          overrideCellWidth={true}
          customStyles={{
            borderTop: '1px solid #EEEFF2',
            borderBottom: '1px solid #EEEFF2',
          }}
          wrapperClassName={'fixActionColumn custom-table'}
        />
      )}

      {actionToastData.visibility && (
        <MultiToast
          toastsInfoList={[
            {
              open: actionToastData.visibility,
              onClose: () => dispatch(updateActionToastDataVisibility(false)),
              toastType: actionToastData.type,
              title: actionToastData.title,
              description: actionToastData.description,
              showButton: false,
            },
          ]}
        />
      )}
      <SearchSelectProductsDrawer
        drawerOpen={openProductsDrawer}
        onClose={() => {
          setOpenProductsDrawer(false);
        }}
        columns={columns}
        assignedProductIds={assignedProductIds}
        productIds={draftProductIds ?? []}
        onChange={onChange}
        productsListResponse={productsResponse}
        setPageNo={setSearchAddPageNo}
        pageNo={searchAddPageNo}
        pageSize={searchAddPageSize}
        setPageSize={setSearchAddPageSize}
        searchAddProducts={searchAddProducts}
        isMappingLoading={isMappingLoading}
      />
    </div>
  );
};
