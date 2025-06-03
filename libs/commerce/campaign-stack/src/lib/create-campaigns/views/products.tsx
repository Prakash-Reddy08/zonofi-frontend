import {
  AppliedSmartFilterView,
  CustomHeader,
  MultiToast,
  OfferTooltip,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  colors,
  CustomFooter,
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
  Tag,
} from '@zonofi/shared';
import React from 'react';
import { useProductsList } from '../hooks/useProductsList';
import { getFormattedAmount } from '@zonofi/common';
import { EmptyView } from '@zonofi/commerce-design-system';
import {
  StringInputItemOptions,
  ListInputItemOptions,
  dispatch,
  updateActionToastDataVisibility,
  CampaignActionType,
  CampaignDataProps
} from '@zonofi/seller-rtk-store';
import { ProductTitleWithImage } from '@zonofi/commerce-common';
import { SearchSelectProductsDrawer } from './search-select-products-drawer';
import { CreateCampaignDropdown } from './create-campaign-dropdown';
import { CreateCampaignEmptyProducts } from './create-campaign-empty-products';
import _ from 'lodash';
import { DualButton, GetString } from '@zonofi/zo-components';

interface ProductsListProps {
  campaignData: CampaignDataProps;
  onChange: (key: string, val: any) => void;
  setOpenProductsDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  openProductsDrawer: boolean;
  openProductUploadDrawer: boolean;
  setOpenProductUploadDrawer: React.Dispatch<React.SetStateAction<boolean>>;
  addProductSuccess: () => void;
  actionType: CampaignActionType;
}
export const ProductsList: React.FC<ProductsListProps> = ({
  campaignData,
  onChange,
  setOpenProductsDrawer,
  openProductsDrawer,
  openProductUploadDrawer,
  setOpenProductUploadDrawer,
  addProductSuccess,
  actionType,
}) => {
  const { assignedParsedProductIds, assignedProductIds, draftProductIds } =
    campaignData;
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
    removeProduct,
    isCampaignProductLoading,
    isSearchAndAddProductLoading,
    handleKeyEnter,
    onSearchSelectEnter,
    handleCancelSearch,
    handleSearchSelectCancelSearch,
  } = useProductsList({
    campaignData,
    onChange,
    assignedProductIds,
    setOpenProductsDrawer,
    openProductsDrawer,
    openProductUploadDrawer,
    addProductSuccess,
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
                assignedParsedProductIds?.includes(
                  item?.productVariants?.[0]?.id
                )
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
                assignedParsedProductIds?.some(
                  (id) => item?.productVariants?.[0]?.id === id
                )
                  ? onChange(
                      'assignedParsedProductIds',
                      assignedParsedProductIds?.filter(
                        (x) => x !== item?.productVariants?.[0]?.id
                      )
                    )
                  : onChange('assignedParsedProductIds', [
                      ...(assignedParsedProductIds
                        ? assignedParsedProductIds
                        : []),
                      item?.productVariants?.[0]?.id,
                    ]);
              }}
            />
          ),
        },
        scheme: item?.productVariants?.[0]?.promotions?.[0]?.promotion ?? '-',
        price: getFormattedAmount(Number(item.productVariants[0]?.price) / 100),
        packSize: item.productVariants[0]?.packSize ?? '1',
        action: (
          <div
            style={{ cursor: 'pointer' }}
            onClick={() => {
              removeProduct([item.productVariants[0]?.id]);
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS?.DeleteIconComponent}
              colors={{
                fill: '#DD360C',
              }}
              height={20}
              width={20}
            />
          </div>
        ),
      }));
    }

    return [];
  };
  return (
    <div className="campaign-products-list">
      <CustomHeader
        left={['heading']}
        right={
          productsData?.length === 0 || _.isUndefined(productsData)
            ? []
            : ['search', 'other', 'break', 'pagination']
        }
        heading={{
          text: `${
            campaignProductsResponse?.data?.data?.total ?? 0
          } Products Added`,
          fontSize: 14,
        }}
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
          onCancelSearch: handleCancelSearch,
          handleKeyEnter: handleKeyEnter,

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
      {/* <AppliedSmartFilterView /> */}
      { isCampaignProductLoading ? (
        <div style={{ height: '100vh', display: 'flex' }}>
          <TableSkeleton columnCount={2} />
        </div>
      ) : campaignProductsResponse.data?.data?.products.length === 0 ? (
        <CreateCampaignEmptyProducts
          setOpenProductUploadDrawer={setOpenProductUploadDrawer}
          selectAndSearchProductsClick={setOpenProductsDrawer}
        />
      ) : !_.isUndefined(productsData) && productsData?.length > 0 ? (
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
      ) : null}
      {campaignData?.assignedParsedProductIds &&
        campaignData?.assignedParsedProductIds?.length > 0 && (
          <CustomFooter
            customInnerStyles={{
              paddingLeft: 16,
              paddingRight: 16,
              paddingTop: 8,
              paddingBottom: 8,
            }}
            // position=''
            left={
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <GetString
                  text={`${campaignData?.assignedParsedProductIds?.length} Products Selected`}
                  fontColor="#FFFFFF"
                  fontSize="14px"
                  fontStyle="regular"
                  style={{ marginRight: 6 }}
                />
                <div
                  onClick={() => {
                    onChange('assignedParsedProductIds', []);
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
                      campaignData?.assignedParsedProductIds?.length ===
                      productsData?.length
                        ? 'Remove All'
                        : 'Remove'
                    }`,
                    styles: { fontWeight: '600' },
                    onClick: () => {
                      removeProduct(
                        campaignData?.assignedParsedProductIds ?? []
                      );
                      onChange('assignedParsedProductIds', []);
                    },
                    disabled: false,
                    backgroundColor: '#DD360C',
                    width: '122px',
                    fontColor: 'white',
                    border: '1px solid #DD360C',
                    borderRadius: '4px',
                    height: '44px',

                    icon: (
                      <CustomSvg
                        svg={SHARED_SVGS?.minusComponent}
                        colors={{
                          fill: 'white',
                        }}
                        height={20}
                        width={20}
                      />
                    ),
                  }}
                />
              </div>
            }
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
        isSearchAndAddProductLoading={isSearchAndAddProductLoading}
        onSearchSelectEnter={onSearchSelectEnter}
        handleSearchSelectCancelSearch={handleSearchSelectCancelSearch}
      />
    </div>
  );
};
