import React from 'react';
import { CampaignDataProps } from '../CreateCampaigns';
import { CustomHeader } from '@zonofi/seller-design-system';
import {
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
  TreeInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { useSelectProductList } from './useSelectProductList';
import {
  AllInclusiveTable,
  CustomSvg,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import _ from 'lodash';
import { CreateCampaignEmptyCustomers } from './create-campaign-empty-customers';
import { SearchSelectCustomersDrawer } from './search-select-customers-drawer';
import { SearchSelectProductDrawer } from './search-select-product-drawer';
import { CreateCampaignDropdown } from './create-campaign-dropdown';
import { ProductTitleWithImage } from '@zonofi/commerce-common';
import { getFormattedAmount } from '@zonofi/common';

interface SelectedProductListProps {
  setOpenProductsDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
  openProductsDrawer?: boolean;
  openProductUploadDrawer?: boolean;
  setOpenProductUploadDrawer?: React.Dispatch<React.SetStateAction<boolean>>;
  campaignData?: CampaignDataProps;
  onChange: (key: string, val: any) => void;
}

export const SelectProductList: React.FC<SelectedProductListProps> = ({
  setOpenProductsDrawer,
  openProductsDrawer,
  openProductUploadDrawer,
  setOpenProductUploadDrawer,
  campaignData,
  onChange,
}) => {
  const {
    productsIds,
    draftProductIds,
    assignedParsedProductIds,
    assignedProductIds,
  } = campaignData;
  const {
    campaignProductResponse,
    setPageNo,
    productData,
    pageNo,
    pageSize,
    setPageSize,
    handleKeyEnter,
    parsedColumns,
    columns,
    searchAddPageSize,
    setSearchAddPageSize,
    searchAddPageNo,
    getStatus,
    setSearchAddPageNo,
    productsListResponse,
    isMappingLoading,
    searchAddProduct,
    removeProduct,
  } = useSelectProductList({
    setOpenProductsDrawer,
    openProductsDrawer,
    openProductUploadDrawer,
    setOpenProductUploadDrawer,
    campaignData,
    onChange,
  });

  const getCustomerData = (productData: any[]) => {
    return productData?.map((item) => ({
      productTitle: item?.productVariants[0]?.name,
      MOQ: item?.productVariants[0]?.minOrderQty,
      price: getFormattedAmount(Number(item.productVariants[0]?.PTR) / 100),
      action: (
        <div
          style={{ cursor: 'pointer' }}
          onClick={() => {
            removeProduct(item?.productVariants[0].id);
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
  };

  return (
    <div className="campaign-products-list">
      <CustomHeader
        left={['heading']}
        right={
          _.isEmpty(productData)
            ? []
            : ['search', 'other', 'break', 'pagination']
        }
        heading={{ text: 'Products', fontSize: 16 }}
        subHeading={{
          text: 'Below selected products will receive the campaign',
          fontSize: 12,
        }}
        customHeight={64}
        pagination={{
          startRecord: campaignProductResponse?.data?.data?.startRecord ?? 0,
          endRecord: campaignProductResponse?.data?.data?.endRecord ?? 0,
          totalRecords: campaignProductResponse?.data?.data?.total ?? 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(
            (campaignProductResponse?.data?.data?.total || 0) / pageSize
          ),
          setPageSize: setPageSize,
          pageSize: pageSize,
        }}
        SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
        search={{
          handleKeyEnter: handleKeyEnter,
          searchData: campaignProductResponse?.data?.data?.products ?? [],
          searchActiveScreen: 'addCampaignCustomers',
          placeholderText: 'Search by Firm Name',
          showEnterIcon: true,
        }}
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
        extraJSXElements={[
          <CreateCampaignDropdown
            setOpenCustomerUploadDrawer={setOpenProductUploadDrawer}
            selectAndSearchClick={setOpenProductsDrawer}
            buttonText={'Search and Add Products'}
          />,
        ]}
      />
      {campaignProductResponse?.isLoading ? (
        <div style={{ flex: 1, display: 'flex' }}>
          <TableSkeleton columnCount={3} />
        </div>
      ) : _.isEmpty(productData) ? (
        <CreateCampaignEmptyCustomers
          setOpenCustomerUploadDrawer={setOpenProductUploadDrawer}
          selectAndSearchCustomersClick={setOpenProductsDrawer}
          productObj={{
            title: 'Choose products for campaign',
            description: 'search product and add to the campaign',
            buttonText: 'Search and Select Products',
          }}
        />
      ) : (
        <AllInclusiveTable
          columns={parsedColumns}
          data={getCustomerData(productData ?? []) || []}
          overrideCellWidth={true}
          customStyles={{
            borderTop: '1px solid #EEEFF2',
            borderBottom: '1px solid #EEEFF2',
          }}
        />
      )}
      <SearchSelectProductDrawer
        drawerOpen={openProductsDrawer}
        onClose={() => {
          setOpenProductsDrawer && setOpenProductsDrawer(false);
        }}
        columns={columns}
        productsIds={productsIds}
        getStatus={getStatus}
        draftProductIds={draftProductIds}
        onChange={onChange}
        productsListResponse={productsListResponse}
        setPageNo={setSearchAddPageNo}
        pageNo={searchAddPageNo}
        pageSize={searchAddPageSize}
        setPageSize={setSearchAddPageSize}
        searchAddProduct={searchAddProduct}
        isMappingLoading={isMappingLoading}
      />
    </div>
  );
};
