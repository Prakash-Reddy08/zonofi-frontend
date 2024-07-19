import { useReactTableCell } from '@zonofi/seller-utilities';
import React, { useContext } from 'react';
import { ProductConfig } from '../configs/products';
import { ListInputItemOptions } from '@zonofi/seller-rtk-store';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { AllInclusiveTable, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { TexitWithBgColor } from '@zonofi/commerce-price-list-stack';
import { getFormattedAmount } from '@zonofi/common';
import './views.scss';
import { ProductData } from '../dummydata';

const getImageIcon = (src, width?, height?) => {
  return (
    <img
      alt="icon"
      src={src}
      width={width || '12px'}
      height={height || '12px'}
      style={{ width: '100%', display: 'flex', alignItems: 'center' }}
    />
  );
};

export const Products = ({ erpData, onSkipStep, onContinue }) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const columns = useReactTableCell(
    ProductConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getColor = (status: string) => {
    if (status === 'PROCESSED' || status === 'MAPPING FOUND') {
      return {
        bgColor: '#DEF8ED',
        fontColor: '#2ABB7F',
      };
    } else if (status === 'UNPROCESSED' || status === 'MAPPING ERROR') {
      return {
        bgColor: '#FDE0D9',
        fontColor: '#DD360C',
      };
    } else if (status === 'PARTIALLY MAPPED') {
      return {
        bgColor: '#FFF3DC',
        fontColor: '#B27800',
      };
    }

    return { bgColor: '#DBE9FF', fontColor: '#0067FF' };
  };

  const getTextPairUI = (firstText: string, secondText?: string) => {
    return (
      <div className="products-column-pair">
        <span style={{ ...theme.fontConfig.regular, fontSize: '14px' }}>
          {firstText}
        </span>
        {secondText && (
          <span
            style={{
              ...theme.fontConfig.regular,
              fontStyle: 'italic',
              fontSize: '14px',
              color: '#8590A2',
            }}
          >
            {secondText}
          </span>
        )}
      </div>
    );
  };

  const getProductDetails = (text) => {
    return (
      <div className="products-column-pair">
        <span style={{ ...theme.fontConfig.semiBold, fontSize: '14px' }}>
          {text}
        </span>
      </div>
    );
  };

  const getColumnData = () => {
    return ProductData.map((item) => {
      return {
        sNo: item.sNo,
        updateData: getImageIcon(
          item.updateData
            ? SHARED_SVGS.CheckBoxZonoBlue
            : SHARED_SVGS.CheckBoxDefault,
          '16px',
          '16px'
        ),
        productName: getProductDetails(item.productName),
        sku: getTextPairUI(item.sku.firstSku, item.sku.secondSku),
        buyingPrice: getTextPairUI(
          getFormattedAmount(item.buyingPrice.firstPrice),
          getFormattedAmount(item.buyingPrice.secondPrice)
        ),
        sellingPrice: getTextPairUI(
          getFormattedAmount(item.sellingPrice.firstPrice),
          getFormattedAmount(item.sellingPrice.secondPrice)
        ),
        margin: getTextPairUI(getFormattedAmount(item.margin)),
        packSize: item.packSize,
        mappingStatus: (
          <div className="invoice-mapping">
            <TexitWithBgColor
              // icon={getImageIcon(SHARED_SVGS.Warning)}
              text={item.mappingStatus.toUpperCase()}
              bgColor={getColor(item.mappingStatus.toLocaleUpperCase()).bgColor}
              fontColor={
                getColor(item.mappingStatus.toLocaleUpperCase()).fontColor
              }
            />
            <span
              style={{
                ...theme.fontConfig.regular,
                fontStyle: 'italic',
                fontSize: '12px',
                color: '#414854',
              }}
            >
              {item.mappingMsg}
            </span>
          </div>
        ),
      };
    });
  };

  return (
    <>
      <div className="erp-sync-preview-custom-header">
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
        <AllInclusiveTable
          headerPaddingLeft={32}
          rowPaddingLeft={32}
          columns={columns}
          data={getColumnData() || []}
          wrapperClassName={'fixActionColumn'}
        />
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
