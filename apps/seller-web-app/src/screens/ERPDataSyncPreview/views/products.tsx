import React, { useContext, useEffect, useState } from 'react';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ERPDataSyncProductConfig } from '../configs/products';
import {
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
import { confirmModalDummyDataProducts, optionsArray } from '../dummydata';
import { DropDown } from './drop-down';
import TextPair from './text-pair';
import { ERPData } from '../model';
import { MappingStatusTag } from './mapping-status-tag';
import { useSearchParams } from 'react-router-dom';
import { ProductListDrawer } from '@zonofi/commerce-products-stack';

interface ProductsProps {
  erpData: ERPData;
  updateErpData: (updatedData: ERPData) => void;
  onSkipStep: () => any;
  onContinue: () => any;
}

export const Products: React.FC<ProductsProps> = ({
  erpData,
  updateErpData,
  onSkipStep,
  onContinue,
}) => {
  const [params] = useSearchParams();
  const uploadBatchId = params?.get('batchId');
  const { theme } = useContext(ThemeContext);
  const workspaceId = useAppSelector(getWorkspaceId);

  const [openProductListDrawer, setOpenProductListDrawer] = useState(true);
  const [openConfirmationModal, setOpenConfirmationModal] = useState(false);

  const [getProductsListAPI, getProductsListAPIResponse] =
    useLazyGetBulkImportDataQuery();

  const columns = useReactTableCell(
    ERPDataSyncProductConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getProductDetails = (text) => {
    return (
      <div className="erp-title-with-dropdown">
        <span style={{ ...theme.fontConfig.semiBold, fontSize: '14px' }}>
          {text}
        </span>
        <DropDown
          selectedValue={'Bb Royal Toor Dal - Desi, 1 Kg'}
          hideAvatar={true}
          onSelectOption={(option) => {
            console.log('selected val: ', option);
          }}
          options={optionsArray.map((option, index) => ({
            id: index.toString(),
            text1: option.name,
            text2: option.phone,
          }))}
          master="Products"
          showViewAll={true}
          onClickViewAll={() => {
            console.log('clicked');
            setOpenProductListDrawer(true);
          }}
        />
      </div>
    );
  };

  const renderCheckbox = (value, disabled, toggleSelection) => {
    return (
      <img
        alt="checkbox"
        className="erp-sync-checkbox"
        src={value ? SHARED_SVGS.CheckBoxZonoBlue : SHARED_SVGS.CheckBoxDefault}
        onClick={toggleSelection}
        style={{ padding: '0px 32px' }}
      />
    );
  };

  const getPrice = (text1: number, text2?: number) => {
    return (
      <TextPair
        firstText={getFormattedAmount(text1)}
        secondText={text2 && getFormattedAmount(text2)}
      />
    );
  };

  const getColumnData = () => {
    return erpData?.products?.map((item, index) => {
      const toggleSelection = () => {
        updateErpData({
          ...erpData,
          products: erpData?.products?.map((val, i) => {
            if (index === i) {
              return {
                ...val,
                updateData: !val?.updateData,
              };
            }
            return val;
          }),
        });
      };
      return {
        sNo: item.sNo,
        updateData: renderCheckbox(item?.updateData, false, toggleSelection),
        productName: getProductDetails(item.productName),
        sku: (
          <TextPair
            firstText={item.sku.firstSku}
            secondText={item.sku.secondSku}
          />
        ),
        buyingPrice: getPrice(
          item.buyingPrice.firstPrice,
          item.buyingPrice.secondPrice
        ),
        sellingPrice: getPrice(
          item.sellingPrice.firstPrice,
          item.sellingPrice.secondPrice
        ),
        margin: getPrice(item.margin),
        packSize: item.packSize,
        mappingStatus: <MappingStatusTag status={item?.mappingStatus} />,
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
    getProductsListAPI({
      uploadBatchId: uploadBatchId,
      params: {
        entity: 'PRODUCT_MASTER',
        pageNo: 1,
        pageSize: 20,
      },
    });
  }, []);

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
        {getProductsListAPIResponse?.isFetching ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            headerPaddingLeft={32}
            rowPaddingLeft={32}
            columns={columns}
            data={getColumnData() || []}
            wrapperClassName={'fixActionColumn'}
            showFixedColumnShadow={true}
          />
        )}
      </div>
      <div className="erp-sync-preview-footer">
        <div></div>
        <div
          className="erp-sync-preview-footer-btns"
          style={theme.fontConfig.semiBold}
        >
          <div className="erp-footer-btn-secondary" onClick={onSkipStep}>
            Skip
          </div>
          <div
            className="erp-footer-btn-primary"
            onClick={() => setOpenConfirmationModal(true)}
          >
            Confirm & Continue
          </div>
        </div>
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
