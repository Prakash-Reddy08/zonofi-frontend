import { LoadingSpinner, ThemeContext } from '@zonofi/shared';
import React, {
  KeyboardEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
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
  onSave: (updatedLine: OrderDataLine) => void;
  editLineId: string | number;
  setEditLineId: (val: string | number) => void;
  onDelete: () => void;
  onAddNewProduct: (product: ProductVariants) => void;
  onIncrementDecrement: () => void;
  saveLoading: boolean;
  onReplace: (product: ProductVariants) => void;
  filteredData: OrderDataLine[];
  setFilteredData: (val: OrderDataLine[]) => void;
  searchActive: boolean;
  setSearchActive: (val: boolean) => void;
  searchKey: string;
  setSearchKey: (val: string) => void;
}

export const OrderDetails: React.FC<OrderDetailsProps> = ({
  data,
  customerId,
  allowEdit,
  isPO,
  onSave,
  editLineId,
  setEditLineId,
  onDelete,
  onAddNewProduct,
  onIncrementDecrement,
  saveLoading,
  onReplace,
  filteredData,
  setFilteredData,
  searchActive,
  setSearchActive,
  searchKey,
  setSearchKey,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const loggedInUser = useGetLoggedInUserType();

  const searchInputRef = useRef(null);

  const [selectedTab, setSelectedTab] = useState('products');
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

  const onSearchHandler = (value: string) => {
    setSearchKey(value);
    setSearchActive(true);
    if (allowEdit) {
      if (value === '') setProductsList([]);
      else {
        fetchProducts({
          workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
          params: { pageNo: 1, pageSize: 40, customerId: customerId },
          body: { searchKey: value },
        });
      }
    }
  };

  const { action, ...rest } = columnConfigOrder;
  const viewConfig = { ...rest };
  const columnConfig = allowEdit ? columnConfigOrder : viewConfig;

  const tabData: Record<string, JSX.Element> = {
    products: (
      <ViewOrderTable
        columnConfig={columnConfig}
        orderData={data}
        data={filteredData || []}
        setData={setFilteredData}
        onReplace={(val: string, poFileLineId: string) => {
          setSearchKey(val);
          setSearchActive(true);
          searchInputRef?.current?.focus();
          setSelectedPoLineId(poFileLineId);
          onSearchHandler(val);
        }}
        onSave={onSave}
        editLineId={editLineId}
        setEditLineId={setEditLineId}
        onDelete={onDelete}
        saveLoading={saveLoading}
        toggleSearch={() => {
          setSearchActive(true);
          searchInputRef?.current?.focus();
        }}
        isEdit={allowEdit}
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
    if (!allowEdit) {
      if (searchKey.length > 0) {
        const matches = [...(data?.lines || [])].filter(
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
      } else setFilteredData(data?.lines);
    }
  }, [allowEdit, data, searchKey]);

  const tabs = isPO ? ['products', 'orderData'] : ['products'];

  useEffect(() => {
    if (fetchProductsResponse?.isSuccess) {
      const data = fetchProductsResponse?.data?.products?.map(
        (x) => x.productVariants?.[0]
      );
      setProductsList(data);
    }
  }, [fetchProductsResponse]);

  return _.isEmpty(data) ? (
    <section className="main-section">
      <span
        className="comms-font-size-medium"
        style={{ ...theme.fontConfig.regular, padding: 16 }}
      >
        Items are not available in this order.
      </span>
    </section>
  ) : (
    <section className="main-section">
      <div className="order-header">
        <div className="tab-navigator">
          {tabs.map((tab, index) => (
            <span
              key={index}
              className={`tab ${
                selectedTab === tab ? 'selected' : ''
              } comms-font-size-regular`}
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
            {selectedPoLineId ? (
              <div className="search-replace-text-container">
                <span
                  className="search-replace-text"
                  style={theme.fontConfig.regular}
                >
                  Replace with
                </span>
              </div>
            ) : null}
            <input
              onChange={(e) => {
                onSearchHandler(e.target.value);
              }}
              placeholder={
                allowEdit
                  ? 'Search and add Product title'
                  : 'Search SKU, Product Name'
              }
              style={theme.fontConfig.regular}
              value={searchKey}
              ref={searchInputRef}
            />
            {(searchKey?.length !== 0 || searchActive) && (
              <COMMS_SVGS.CloseCross
                className="close-icon"
                onClick={() => {
                  onSearchHandler('');
                  setSearchActive(false);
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
          {productsList.length !== 0 && searchActive && (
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
                    onReplace(x);
                    setEditLineId(x?.id);
                  }}
                />
              ))}
            </div>
          )}
          {fetchProductsResponse?.data?.products?.length === 0 && searchActive && (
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
