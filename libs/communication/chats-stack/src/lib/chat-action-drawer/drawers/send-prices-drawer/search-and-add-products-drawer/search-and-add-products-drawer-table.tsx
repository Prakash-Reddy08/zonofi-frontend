import {
  ColumnConfig,
  getCurrentChannel,
  getWorkspaceId,
  Products,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  AllInclusiveTable,
  colors,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import React, { KeyboardEvent, useEffect, useRef, useState } from 'react';
import { getFormattedAmount } from '@zonofi/common';
import _ from 'lodash';
import { COMMS_SVGS } from '../../../../assets';
import { PriceListItemForPayload } from '../../../../data-hooks';

export interface SearchAndAddProductsDrawerTableProps {
  selectedProducts: Array<string>;
  setSelectedProducts: (val: string[]) => void;

  setAddedPriceListItems: (val: PriceListItemForPayload[]) => void;
  addedPriceListItems: PriceListItemForPayload[];
  getProductsListAPIResponseData: Products | undefined;
  getProductsListAPIResponseIsLoading: boolean;
}

export default function SearchAndAddProductsDrawerTable(
  props: SearchAndAddProductsDrawerTableProps
) {
  const {
    selectedProducts,
    setSelectedProducts,

    addedPriceListItems,
    setAddedPriceListItems,
    getProductsListAPIResponseData,
    getProductsListAPIResponseIsLoading,
  } = props;

  const [activeRowInput, setActiveRowInput] = useState<number>(0);

  const { theme } = React.useContext(ThemeContext);

  const checkboxData = {
    checkboxIcon:
      //    selectedPriceListItem?.length > 0
      //      ? productData?.every((x) =>
      //          selectedPriceListItem?.some(
      //            (item) => item.productVariantId === x.productVariantId
      //          )
      //        )
      //        ? SHARED_SVGS.CheckBoxBlueSVG
      //        : SHARED_SVGS.Neutral
      //      :
      SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      //  if (productData.length !== selectedPriceListItem.length) {
      //    const data = [];
      //    setSelectedPriceListItem([]);
      //    for (let i = 0; i < productData.length; i++) {
      //      data.push({
      //        productVariantId: Number(productData[i].productVariantId),
      //        name: productData[i].name,
      //        ptr: productData[i].ptr,
      //        pts: productData[i].pts,
      //        cfas: productData[i].cfas,
      //        sku: productData[i].sku,
      //      });
      //    }
      //    setSelectedPriceListItem(data);
      //  } else {
      //    setSelectedPriceListItem([]);
      //  }
      //  onChange('totalSelectedItem', selectedPriceListItem.length);
    },
  };

  const tableConfig: Record<any, ColumnConfig> = {
    productTitle: {
      name: 'Product Title',
      field: 'checkboxNavigate',
      isCheckboxField: true,
    },
    newPrice: {
      name: 'Price',
      alignment: 'flex-end',
    },
  };

  const columns = useReactTableCell(
    tableConfig,
    () => {},
    '',
    () => {},
    <></>,
    '',
    checkboxData
  );

  const keyboardHandler = (
    actionType: string,
    itemIndex: number,
    event?: KeyboardEvent<HTMLInputElement>
  ) => {
    if (actionType === 'blur') {
      setActiveRowInput(-1);
    } else if (event && event.shiftKey && event.code === 'Tab') {
      event.preventDefault();
      if (itemIndex === 0) {
        return;
      }
      const nextIndex = itemIndex - 1;
      setActiveRowInput(nextIndex);
    } else if (event && event.key === 'Tab') {
      event.preventDefault();
      // if (itemIndex === selectedOptions?.length - 1) {
      //   return;
      // }
      const nextIndex = itemIndex + 1;
      setActiveRowInput(nextIndex);
    }
  };

  const getString = (text: string, fontSize?: string) => {
    return (
      <span
        className="regular-14"
        style={{
          fontSize: '14px',
          color: '#1D1D22',
          textTransform: 'capitalize',
          height: 60,
          display: 'flex',
          alignItems: 'center',
        }}
      >
        {text}
      </span>
    );
  };

  const getData = () => {
    const data = [];
    const currentItems = getProductsListAPIResponseData?.products;
    const filterCurrentItems = currentItems?.filter(
      (item) =>
        !addedPriceListItems.some(
          (addedItem) =>
            addedItem.productVariantId ===
            item?.productVariants[0]?.productVariantId
        )
    );

    return (
      filterCurrentItems?.map((item, index) => ({
        sNo: getString((index + 1).toString(), '12px'),
        productVariantId: item?.productVariants[0]?.productVariantId,
        productTitle: {
          title: getString(item?.productVariants[0]?.name, '12px'),
          image: tableConfig['productTitle'].isCheckboxField && (
            <img
              alt="img"
              src={
                selectedProducts.includes(
                  item?.productVariants[0]?.productVariantId.toString()
                )
                  ? SHARED_SVGS.CheckBoxZonoBlue
                  : SHARED_SVGS.UncheckedBox
              }
              style={{ marginRight: '20px', marginLeft: '5px' }}
              onClick={() => {
                if (
                  !selectedProducts.includes(
                    item?.productVariants[0]?.productVariantId.toString()
                  )
                ) {
                  setSelectedProducts([
                    ...selectedProducts,
                    item?.productVariants[0]?.productVariantId.toString(),
                  ]);
                } else {
                  const newData = selectedProducts.filter(
                    (productId) =>
                      productId !==
                      item?.productVariants[0]?.productVariantId.toString()
                  );
                  setSelectedProducts(newData);
                }
              }}
            />
          ),
          isHyperLink: false,
        },
        newPrice:
          item?.productVariants[0]?.price != null
            ? getString(
                getFormattedAmount(
                  Math.floor(item?.productVariants[0].price / 100)
                )
              )
            : '',
      })) || []
    );

    return data;
  };

  return (
    <div className="list-container">
      <div
        style={{
          height: '100%',
          overflow: 'auto',
          border: '1px solid #DFE0E0',
          borderRadius: '4px',
          display: 'flex',
        }}
      >
        {getProductsListAPIResponseIsLoading ? (
          <TableSkeleton columnCount={5} />
        ) : (
          <AllInclusiveTable
            columns={columns}
            data={getProductsListAPIResponseData ? getData() : []}
            customStyles={{
              borderTop: 'none',
              borderBottom: '1px solid #DFE0E0',
            }}
            currentActiveIndex={activeRowInput}
            wrapperClassName={'fixActionColumn'}
          />
        )}
      </div>
    </div>
  );
}
