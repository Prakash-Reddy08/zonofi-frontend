import { DrawerWrapperNew } from '@zonofi/zo-components';
import React from 'react';
import {
  DeleteStatusEnum,
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
} from '@zonofi/seller-rtk-store';
import '../individual-product-customer-deletion.scss';
import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';

import { EmptyView } from '@zonofi/commerce-design-system';
import { useIndividualProductsDeletionProps } from './use-individual-products-deletion';
import { IndividualHeader } from '../individual-header';
import { AppliedSmartFilterView } from '../../applied-smart-filter-view/applied-smart-filter-view';
import { IndividualProductCustomerDeletionFooter } from '../components/individual-product-customer-deletion.footer';
import CustomHeader from '../../custom-header/custom-header';
import { IOSSwitch } from '../../IossSwitch';
interface IndividualProductsDeletionsProps {
  drawerOpen: boolean;
  onClose: () => void;
  type: DeleteStatusEnum;
  setDeletionStatus: React.Dispatch<React.SetStateAction<DeleteStatusEnum>>;
}
export const IndividualProductsDeletions = ({
  drawerOpen,
  onClose,
  type,
  setDeletionStatus,
}: IndividualProductsDeletionsProps) => {
  const productHeader = useIndividualProductsDeletionProps({ type });
  const {
    productpageNo,
    setProductsetPageNo,
    productpageSize,
    setProductPageSize,
    getProductListData,
    getProducts,
    productColumn,
    productsResponse,
    selectedProductVariants,
    setSelectedProductVariants,
    onDeleteProducts,
    showSelect,
    setShowSelect,
  } = productHeader;

  return (
    <DrawerWrapperNew
      width="838px"
      open={drawerOpen}
      onClose={onClose}
      variant="default"
    >
      <div className="individual-deletion">
        <IndividualHeader
          type={type}
          closeAction={() => {
            onClose();
          }}
          prevScreen={() =>
            setDeletionStatus(DeleteStatusEnum.INDIVIDUALPRODUCT)
          }
        />
        <div className="individual-deletion-body">
          <div className="individual-deletion-body-warning-container">
            <img
              src={SHARED_SVGS.InfoIconBlack}
              alt="info icon"
              width={16}
              height={16}
            />
            <span className="individual-deletion-body-warning-container-text primary-font-regular">
              Warning :This will permanently delete selected Products. This
              action cannot be undone
            </span>
          </div>
          <div className="individual-deletion-body-table">
            <div>
              {type === DeleteStatusEnum.INDIVIDUALPRODUCT && (
                <>
                  <div
                    style={{
                      backgroundColor: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      borderRadius: '12px 12px 0px 0px',
                      padding: '7px 16px',
                      justifyContent: 'space-between',
                      borderBottom: '1px solid #D9D9D9',
                      position: 'relative',
                    }}
                  >
                    <CustomHeader
                      left={['heading']}
                      right={[
                        'search',
                        'filter',
                        'other',
                        'break',
                        'pagination',
                      ]}
                      heading={{
                        text: 'Products',
                        fontSize: 14,
                      }}
                      pagination={{
                        startRecord: productsResponse?.data?.startRecord || 0,
                        endRecord: productsResponse?.data?.endRecord || 0,
                        totalRecords: productsResponse?.data?.total ?? (0 || 0),
                        setPageNo: setProductsetPageNo,
                        pageNo: productpageNo,
                        lastPage: Math.ceil(
                          (productsResponse?.data?.total ?? (0 || 0)) /
                            productpageSize
                        ),
                        setPageSize: setProductPageSize,
                        pageSize: productpageSize,
                      }}
                      SiftScreenType={SiftScreenEnum.PRODUCTS_SCREEN}
                      extraJSXElements={[
                        <div className="show-select-container">
                          <IOSSwitch
                            checked={showSelect}
                            onChange={(e) => {
                              setShowSelect(!showSelect);
                            }}
                          />
                          <span className="show-select-container-text primary-font-regular">
                            Show Selected
                          </span>
                        </div>,
                      ]}
                      search={{
                        placeholderText: 'Search by Product Name',
                        // searchActiveScreen: 'campaignAddProducts',
                        handleKeyEnter: getProducts,
                        showEnterIcon: true,
                        onCancelSearch: getProducts,
                      }}
                      filter={{
                        stringInputItemOptions: [
                          StringInputItemOptions.skuCode,
                        ],
                        listInputItemOptions: [
                          ListInputItemOptions.activeStatus,
                          ListInputItemOptions.divisions,
                          ListInputItemOptions.categories,
                          ListInputItemOptions.ProductSegments,

                          ListInputItemOptions.cfa,
                        ],
                        //   sales: salesView || cfaView,
                      }}
                    />
                  </div>
                  <AppliedSmartFilterView />
                </>
              )}
            </div>
            {productsResponse?.isLoading ? (
              <div style={{ flex: 1, display: 'flex', minHeight: '100%' }}>
                <TableSkeleton columnCount={3} />
              </div>
            ) : (
                showSelect
                  ? selectedProductVariants?.length === 0
                  : productsResponse?.data?.products?.length === 0
              ) ? (
              <EmptyView
                header={
                  showSelect
                    ? 'Selected products not found'
                    : 'Products not found'
                }
                image={''}
              />
            ) : (
              <AllInclusiveTable
                columns={productColumn}
                data={getProductListData()}
                wrapperClassName={'fixActionColumn individual-data-table'}
                overrideCellWidth={true}
                // customStyles={{
                //   borderTop: '1px solid #EEEFF2',
                //   borderBottom: '1px solid #EEEFF2',
                // }}
                tableContainerStyles={{
                  height: '100%',
                }}
              />
            )}
          </div>
        </div>
      </div>
      {selectedProductVariants?.length > 0 && (
        <IndividualProductCustomerDeletionFooter
          selectedIds={selectedProductVariants ?? []}
          setSelectedIds={() => setSelectedProductVariants([])}
          updatePreview={() =>
            setDeletionStatus(DeleteStatusEnum.PREVIEWPRODUCT)
          }
          type={type}
          deleteCustomers={() => {
            if (DeleteStatusEnum.PREVIEWCUSTOMER) {
              onDeleteProducts();
            }

            onClose();
          }}
        />
      )}
    </DrawerWrapperNew>
  );
};
