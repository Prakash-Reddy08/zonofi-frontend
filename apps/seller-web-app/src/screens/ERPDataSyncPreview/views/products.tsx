import React, { useContext, useEffect, useState } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ERPDataSyncProductConfig } from '../configs/products';
import {
  BulkImportDataRecord,
  ERPMappingSuggested,
  ListInputItemOptions,
  getWorkspaceId,
  useAppSelector,
  useLazyGetBulkImportDataQuery,
} from '@zonofi/seller-rtk-store';
import {
  AppliedSmartFilterView,
  CustomHeader,
  Z_SVGS,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  Modal,
  ModalType,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import './views.scss';
import { confirmModalDummyDataProducts } from '../dummydata';
import { DropDown } from './drop-down';
import TextPair from './text-pair';
import { MappingStatusTag } from './mapping-status-tag';
import { ProductListDrawer } from '@zonofi/commerce-products-stack';
import Footer from './footer';

interface ProductsProps {
  onSkipStep: () => any;
  onContinue: () => any;
  uploadBatchId: string;
}

export const Products: React.FC<ProductsProps> = ({
  onSkipStep,
  onContinue,
  uploadBatchId,
}) => {
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [openProductListDrawer, setOpenProductListDrawer] = useState(false);
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);
  // const [productsData, setProductsData] = useState<BulkImportDataRecord[]>([]);

  const [getProductsPreviewAPI, getProductsPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();

  const columns = useReactTableCell(
    ERPDataSyncProductConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getProductDetails = (
    item: BulkImportDataRecord,
    isMapped: boolean,
    mappedTo: ERPMappingSuggested
  ) => {
    return (
      <div className="erp-title-with-dropdown">
        <span style={{ ...theme.fontConfig.semiBold, fontSize: '14px' }}>
          {item?.name}
        </span>
        <DropDown
          master="Products"
          selectedValue={
            isMapped ? mappedTo?.firmName : 'Create as New Product'
          }
          hideAvatar={true}
          showCreateNew={true}
          onSelectOption={(option) => {
            console.log('selected val: ', option);
          }}
          options={
            (item?.mapping_suggested &&
              item?.mapping_suggested
                ?.filter((i) => i?.productVariantId !== item?.mapping_selected)
                ?.map((option, index) => ({
                  id: option?.productVariantId,
                  text1: option?.name,
                  text2: option?.sku,
                }))) ||
            []
          }
          showViewAll={true}
          onClickViewAll={() => {
            console.log('clicked');
            setOpenProductListDrawer(true);
          }}
        />
      </div>
    );
  };

  const renderCheckbox = (value, disabled, index) => {
    return (
      <img
        alt="checkbox"
        className="erp-sync-checkbox"
        src={value ? SHARED_SVGS.CheckBoxZonoBlue : SHARED_SVGS.CheckBoxDefault}
        onClick={() => {}} // toggleSelection(index)
        style={{ padding: '0px 32px' }}
      />
    );
  };

  const getPrice = (text1: number, text2?: number) => {
    return (
      <TextPair
        firstText={getFormattedAmount(text1)}
        secondText={(text2 && getFormattedAmount(text2)) || ''}
      />
    );
  };

  const getMappingBasedOnText = (key: string) => {
    const getKey = () => {
      switch (key) {
        case 'SKU':
          return 'Sku';
        case 'PRODUCT_NAME':
          return 'Product Name';
        case 'DOC_NUMBER':
          return 'Doc Number';
        default:
          return null;
      }
    };

    return (
      <span
        style={{
          color: '#414854',
          fontSize: 12,
          ...theme.fontConfig.italic,
        }}
      >
        Mapping based on
        <span style={theme.fontConfig.semiBoldItalic}>{getKey()}</span>
      </span>
    );
  };

  // const toggleSelection = (index) => {
  //   setProductsData((prevData) => {
  //     const newData = [...prevData];
  //     newData[index] = {
  //       ...newData[index],
  //       toBeProcessed: !newData[index].toBeProcessed,
  //     };
  //     return newData;
  //   });
  // };

  const getColumnData = () => {
    return getProductsPreviewAPIResponse?.data?.records?.map((item, index) => {
      let isMapped = false;
      let mappedTo: ERPMappingSuggested = null;
      if (item?.mapping_selected && item?.mapping_selected?.length !== 0) {
        isMapped = true;
        mappedTo = item?.mapping_suggested?.filter(
          (i) => i?.inviteId === item?.mapping_selected
        )?.[0];
      }

      return {
        sNo: index + 1,
        updateData: renderCheckbox(item?.toBeProcessed, false, index),
        productName: getProductDetails(item, isMapped, mappedTo),
        sku: <TextPair firstText={item?.parentSku} secondText={'N/A'} />,
        buyingPrice: getPrice(item?.productVariants_MRP, 0),
        sellingPrice: getPrice(Number(item?.productVariants_PTR), 0),
        margin: getPrice(0, 0),
        packSize: item?.productVariants_packSize || '-',
        mappingStatus: (
          <MappingStatusTag
            status={item?.mapping_status}
            entity="PRODUCT"
            subText={
              isMapped
                ? getMappingBasedOnText(item?.mapping_criteria?.criteria)
                : ''
            }
          />
        ),
      };
    });
  };

  const ConfirmModalContent = () => {
    return (
      <div className="erp-confirmation-modal-sections">
        {confirmModalDummyDataProducts.map((item) => (
          <div className="erp-confirmation-modal-section">
            <img
              alt="img"
              src={item.img}
              width={18}
              height={18}
              style={{
                padding: '6px',
                borderRadius: '50%',
                backgroundColor: item.bgColor,
              }}
            />
            <TextPair
              style={{ gap: '4px' }}
              firstText={item.text1}
              textStyle1={{ fontWeight: 600, color: '#414854' }}
              secondText={item.text2}
              textStyle2={{ color: '#758195' }}
            />
          </div>
        ))}
      </div>
    );
  };

  useEffect(() => {
    getProductsPreviewAPI({
      uploadBatchId: uploadBatchId,
      params: {
        entity: 'PRODUCT_MASTER',
        pageNo: 1,
        pageSize: 20,
      },
    });
  }, []);

  useEffect(() => {
    if (getProductsPreviewAPIResponse.isSuccess) {
      // setProductsData(getProductsPreviewAPIResponse.data.records);
    }
  }, [getProductsPreviewAPIResponse]);

  return (
    <>
      <div className="erp-sync-preview-custom-header" style={{ zIndex: 0 }}>
        <CustomHeader
          customHeight={50}
          heading={{ text: 'Products', fontSize: 16 }}
          subHeading={{
            text: 'Please map these below products with the Zotok products for synchronization and better experience.',
            fontSize: 16,
          }}
          left={['heading']}
          right={['search', 'columns', 'filter', 'other']}
          filter={{
            listInputItemOptions: [
              ListInputItemOptions.cfa,
              ListInputItemOptions.customers,
              ListInputItemOptions.criteria,
              ListInputItemOptions.priceListStatus,
            ],
          }}
          columnsFilter={{
            columns: [],
          }}
          search={{
            handleKeyEnter: () => {},
            renderSearchCard: null,
            searchData: [],
            placeholderText: 'Search by Name, Code',
          }}
        />
      </div>
      <div style={{ zIndex: 1, position: 'relative' }}>
        <AppliedSmartFilterView />
      </div>
      <div className="invoice-table">
        {getProductsPreviewAPIResponse?.isFetching ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <>
            <AllInclusiveTable
              headerPaddingLeft={32}
              rowPaddingLeft={32}
              columns={columns}
              data={getColumnData() || []}
              wrapperClassName={'fixActionColumn'}
              showFixedColumnShadow={true}
            />
            <Footer
              progressBar={{
                totalValue:
                  getProductsPreviewAPIResponse?.data?.records?.length,
                mappedValue:
                  getProductsPreviewAPIResponse?.data?.records?.filter(
                    (i) =>
                      i?.mapping_selected && i?.mapping_selected?.length !== 0
                  )?.length,
              }}
              firstButtonText="Skip"
              onClickFirstButton={() => onSkipStep()}
              secondButtonText={'Confirm & Continue'}
              onClickSecondButton={() => setOpenConfirmationModal(true)}
            />
          </>
        )}
      </div>

      <ProductListDrawer
        open={openProductListDrawer}
        onClose={() => setOpenProductListDrawer(false)}
        headingText="View All Products"
      />
      <Modal
        open={openConfirmationModal}
        onClickClose={() => setOpenConfirmationModal(false)}
        type={ModalType.MUI}
        customModalStyle={{
          paddingVertical: 40,
          paddingHorizontal: 50,
        }}
        customModalCloseButtonStyle={{ display: 'none' }}
        modalContent={
          <div className="erp-confirmation-modal">
            <div>
              <img src={Z_SVGS.InfoIcon2} />
            </div>
            <span
              className="erp-confirmation-modal-title"
              style={theme.fontConfig.semiBold}
            >
              Product sync confirmation!
            </span>
            <ConfirmModalContent />
            <div
              className="erp-confirmation-modal-btns"
              style={theme.fontConfig.semiBold}
            >
              <div
                className="erp-footer-btn-secondary"
                onClick={() => setOpenConfirmationModal(false)}
              >
                Cancel
              </div>
              <div className="erp-footer-btn-primary" onClick={onContinue}>
                Confirm
              </div>
            </div>
          </div>
        }
      />
    </>
  );
};

export default Products;
