import React, { useContext, useEffect } from 'react';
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
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import './views.scss';
import { optionsArray } from '../dummydata';
import { DropDown } from './drop-down';
import TextPair from './text-pair';
import { ERPData } from '../model';
import { MappingStatusTag } from './mapping-status-tag';
import { useSearchParams } from 'react-router-dom';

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
      <div className="products-column-pair">
        <span style={{ ...theme.fontConfig.semiBold, fontSize: '14px' }}>
          {text}
        </span>
        <DropDown
          selectedValue={'Bb Royal Toor Dal - Desi, 1 Kg'}
          hideAvatar={true}
          options={optionsArray.map((option, index) => ({
            id: index.toString(),
            text1: option.name,
            text2: option.phone,
          }))}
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
          <div className="erp-footer-btn-primary" onClick={onContinue}>
            Confirm & Continue
          </div>
        </div>
      </div>
    </>
  );
};

export default Products;
