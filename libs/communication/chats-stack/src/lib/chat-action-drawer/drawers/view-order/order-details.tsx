import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import React, { KeyboardEvent, useEffect, useMemo, useState } from 'react';
import { ViewOrderTable } from './view-order-table';
import { OrderData, OrderDataLine } from './interface';
import _ from 'lodash';
import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  ManualProductMappingResponse,
  ProductVariants,
  getConfigByTableKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetProductsListMutation,
  useManualProductMappingMutation,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { OrderRawData } from './order-raw-data';
import { ProductCard } from './product-card';

interface OrderDetailsProps {
  data: OrderData;
  customerId: string;
  allowEdit: boolean;
  isPO: boolean;
  onSave: (
    id: number,
    replace?: boolean,
    replaceData?: ManualProductMappingResponse,
    selectedPoLineId?: string
  ) => any;
  updateLines: (lines: OrderDataLine[]) => void;
  editLineId: number;
  setEditLineId: (val: number) => any;
  onDelete: () => any;
  onAddNewProduct: (product: ProductVariants) => any;
  onIncrementDecrement: () => any;
  saveLoading: boolean;
  onReplace: (
    replacedProductInfo: ManualProductMappingResponse,
    selectedPoLineId: string
  ) => any;
}

export const OrderDetails: React.FC<OrderDetailsProps> = ({
  data,
  customerId,
  allowEdit,
  isPO,
  onSave,
  updateLines,
  editLineId,
  setEditLineId,
  onDelete,
  onAddNewProduct,
  onIncrementDecrement,
  saveLoading,
  onReplace,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const loggedInUser = useGetLoggedInUserType();

  const [selectedTab, setSelectedTab] = useState('products');
  const [activeRowInput, setActiveRowInput] = useState<number>();
  const [filteredData, setFilteredData] = useState<OrderDataLine[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const [selectedPoLineId, setSelectedPoLineId] = useState<string>();

  const columnConfigOrder = useAppSelector(
    getConfigByTableKey('chatActionViewOrder')
  );

  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchCustomerProducts, fetchCustomerProductsResponse] =
    useGetProductsListMutation();
  const [fetchCfaProducts, fetchCfaProductsResponse] =
    useGetCfaProductsListMutation();
  const [fetchProducts, fetchProductsResponse] = useMemo(
    () =>
      loggedInUser === 'distributor'
        ? [fetchCustomerProducts, fetchCustomerProductsResponse]
        : [fetchCfaProducts, fetchCfaProductsResponse],
    [loggedInUser, fetchCustomerProductsResponse, fetchCfaProductsResponse]
  );
  const [replaceProduct, replaceProductResponse] =
    useManualProductMappingMutation();

  const onReplaceProduct = (selectedProduct: ProductVariants) => {
    replaceProduct({
      inviteId: customerId,
      body: {
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        POLines: [
          {
            POFileId: data?.poFileId,
            POLineId: selectedPoLineId,
            principleProductName: selectedProduct?.name,
            productVariantId: selectedProduct?.productVariantId,
            principalErpSku: selectedProduct?.sku,
            isOrderSubmitted: true,
          },
        ],
      },
    });
  };

  const onSearchHandler = (value: string) => {
    setSearchKey(value);
    if (allowEdit) {
      if (value === '') setProductsList([]);
      else {
        fetchProducts({
          workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
          params: { pageNo: 1, pageSize: 10, customerId: customerId },
          body: { searchKey: value },
        });
      }
    } else {
      if (value === '') setFilteredData(data?.lines);
      else {
        const matches = filteredData.filter(
          (item) =>
            item?.title
              ?.toLowerCase()
              .replace(' ', '')
              .includes(searchKey.toLowerCase().replace(' ', '')) ||
            item?.skuCode
              ?.toLowerCase()
              .replace(' ', '')
              .includes(searchKey.toLowerCase().replace(' ', ''))
        );
        setFilteredData(matches);
      }
    }
  };

  const keyboardHandler = (
    actionType: string,
    itemIndex: number,
    event?: KeyboardEvent<HTMLInputElement>
  ) => {
    console.log(event, itemIndex);

    if (actionType === 'blur') {
      setActiveRowInput(-1);
    } else if (event.shiftKey && event.code === 'Tab') {
      event.preventDefault();
      if (itemIndex === 0) {
        return;
      }
      const nextIndex = itemIndex - 1;
      setActiveRowInput(nextIndex);
    } else if (event.key === 'Tab') {
      event.preventDefault();
      if (itemIndex === data?.lines?.length - 1) {
        return;
      }
      const nextIndex = itemIndex + 1;
      setActiveRowInput(nextIndex);
    }
  };

  const { action, ...rest } = columnConfigOrder;
  const viewConfig = { ...rest };

  const columnConfig = allowEdit ? columnConfigOrder : viewConfig;
  // const columnConfig = isEdit ? editConfig : viewConfig;

  const tabData: Record<string, JSX.Element> = {
    products: (
      <ViewOrderTable
        columnConfig={columnConfig}
        data={filteredData || []}
        setData={(val) => {
          keyboardHandler('blur', activeRowInput);
          updateLines(val);
        }}
        activeRowInput={activeRowInput}
        keyboardHandler={keyboardHandler}
        onReplace={(val: string, poFileLineId: string) => {
          setSearchKey(val);
          setSelectedPoLineId(poFileLineId);
          onSearchHandler(val);
        }}
        onSave={onSave}
        editLineId={editLineId}
        setEditLineId={setEditLineId}
        onDelete={onDelete}
        saveLoading={saveLoading}
      />
    ),
    orderData: (
      <OrderRawData
        poFileId={data?.poFileId}
        customerId={customerId}
        lines={data?.lines}
      />
    ),
    statusHistory: <div>Status History</div>,
  };

  useEffect(() => {
    if (data?.lines?.length !== 0) {
      setFilteredData(data?.lines || []);
    }
  }, [data]);

  const tabs = isPO ? ['products', 'orderData'] : ['products'];

  useEffect(() => {
    if (fetchProductsResponse?.isSuccess) {
      const data = fetchProductsResponse?.data?.products?.map(
        (x) => x.productVariants?.[0]
      );
      setProductsList(data);
    }
  }, [fetchProductsResponse]);

  useEffect(() => {
    if (replaceProductResponse?.isSuccess) {
      const updatedLineData = replaceProductResponse?.data;

      onReplace(updatedLineData, selectedPoLineId);
    }
  }, [replaceProductResponse]);

  return (
    <section className="main-section">
      <div className="order-header">
        <div className="tab-navigator">
          {tabs.map((tab, index) => (
            <span
              key={index}
              className={`tab ${selectedTab === tab ? 'selected' : ''}`}
              onClick={() => setSelectedTab(tab)}
              style={{
                ...theme.fontConfig.semiBold,
                ...(selectedTab === tab
                  ? {
                      color: theme.secondary,
                      borderColor: theme.secondary,
                    }
                  : { color: '#808285', borderColor: 'transparent' }),
              }}
            >
              {_.startCase(_.camelCase(tab))}
            </span>
          ))}
        </div>

        <div className="search-container">
          <div className="search_bar">
            <COMMS_SVGS.Search className="icon" />
            <input
              onChange={(e) => {
                onSearchHandler(e.target.value);
              }}
              placeholder={'Search SKU, Product Name'}
              style={theme.fontConfig.regular}
              value={searchKey}
            />
            {searchKey?.length !== 0 && (
              <COMMS_SVGS.CloseCross
                className="close-icon"
                onClick={() => {
                  onSearchHandler('');
                  setEditLineId(-1);
                  setSelectedPoLineId(undefined);
                }}
              />
            )}
          </div>

          {fetchProductsResponse?.isLoading && (
            <div className="product-list">
              <LoadingSpinner size={'small'} />
            </div>
          )}
          {productsList.length !== 0 && (
            <div className="product-list">
              {productsList?.map((x) => (
                <ProductCard
                  product={x}
                  lines={data?.lines}
                  poFileLineId={selectedPoLineId}
                  onAddNewProduct={() => {
                    onAddNewProduct(x);
                    setEditLineId(x?.id);
                  }}
                  onDelete={() => {
                    onDelete();
                    setEditLineId(x?.id);
                  }}
                  onIncrementDecrement={() => {
                    onIncrementDecrement();
                    setEditLineId(x?.id);
                  }}
                  isLoading={saveLoading && editLineId === x?.id}
                  onReplace={() => {
                    onReplaceProduct(x);
                    setEditLineId(x?.id);
                  }}
                />
              ))}
            </div>
          )}
          {fetchProductsResponse?.data?.products?.length === 0 && (
            <div className="product-list">
              <span style={{ ...theme.fontConfig.regular, paddingLeft: 10 }}>
                No products found
              </span>
            </div>
          )}
        </div>
      </div>
      {tabData[selectedTab]}
    </section>
  );
};
