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
import { COMMS_SVGS } from '../../../assets';
import {
  ProductVariants,
  UpdateOrderRequest,
  getConfigByTableKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetProductsListMutation,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { useGetIsUserPermitted } from '@zonofi/seller-utilities';
import { OrderRawData } from './order-raw-data';
import { ProductCard } from './product-card';
import { ApproveFooter } from './approve-footer';

interface OrderDetailsProps {
  data: OrderData;
  customerId: string;
  allowEdit: boolean;
  isPO: boolean;
  onSave: (
    updatedLine: OrderDataLine,
    isPriceUpdated?: boolean,
    type?: 'price' | 'quantity' | 'discount' | 'remap'
  ) => void;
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
  orderId: string;
  onCloseActionDrawer: () => void;
  notifyToBuyerFlag: boolean;
  selectedPoLineId: string;
  setSelectedPoLineId: (val: string) => void;
  isZoAIScreen?: boolean;
  onOrderAccept?: (id: string) => void;
  editOrderInParentDrawer: (data: UpdateOrderRequest) => void;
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
  orderId,
  onCloseActionDrawer,
  notifyToBuyerFlag,
  selectedPoLineId,
  setSelectedPoLineId,
  isZoAIScreen,
  onOrderAccept,
  editOrderInParentDrawer,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const loggedInUser = useGetLoggedInUserType();

  const searchInputRef = useRef(null);

  const [selectedTab, setSelectedTab] = useState('products');
  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const [highlightBtn, setHighlightBtn] = useState<
    'approve' | 'notify' | undefined
  >(undefined);
  const [activeRowInput, setActiveRowInput] = useState<number>(0);
  const [activeInputType, setActiveInputType] = useState<'price' | 'quantity'>(
    'price'
  );
  const [deletedRowInput, setDeletedRowInput] = useState(-1);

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
        console.log(data?.lines?.[0]?.cfaId, data, 'cfaId cfaID cfaId');
        fetchProducts({
          workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
          params: {
            pageNo: 1,
            pageSize: 40,
            customerId: customerId,
            //@ts-ignore
            cfaIds: [data?.cfaId],
          },
          body: { searchKey: value },
        });
      }
    }
  };

  const handleKeyPress = (
    itemIndex: number,
    jumpToFooter: boolean,
    event: KeyboardEvent,
    toggleBtn?: boolean
  ) => {
    if (event.shiftKey && event.code === 'Tab') {
      event.preventDefault();
      if (jumpToFooter || activeInputType === 'price') {
        if (itemIndex === 0) {
          return;
        }
        const nextIndex = itemIndex - 1;
        setActiveRowInput(nextIndex);
        !jumpToFooter && setActiveInputType('quantity');
      } else if (toggleBtn) {
        if (highlightBtn === 'notify') {
          setHighlightBtn('approve');
        } else {
          setHighlightBtn(undefined);
          setActiveRowInput(filteredData?.length - 1);
          setActiveInputType('quantity');
        }
      } else {
        setActiveInputType('price');
      }
    } else if (event.key === 'Tab') {
      event.preventDefault();
      if (jumpToFooter || activeInputType === 'quantity') {
        if (itemIndex === filteredData?.length - 1) {
          setHighlightBtn('approve');
        } else {
          const nextIndex = itemIndex + 1;
          setActiveRowInput(nextIndex);
          !jumpToFooter && setActiveInputType('price');
        }
      } else if (toggleBtn) {
        if (highlightBtn === 'approve') {
          setHighlightBtn('notify');
        } else {
          setHighlightBtn(undefined);
          setActiveRowInput(0);
          setActiveInputType('price');
        }
      } else {
        setActiveInputType('quantity');
      }
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (itemIndex === 0) {
        return;
      }
      const nextIndex = itemIndex - 1;
      setActiveRowInput(nextIndex);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (itemIndex === filteredData?.length - 1) {
        return;
      }
      const nextIndex = itemIndex + 1;
      setActiveRowInput(nextIndex);
    } else if (event.key === 'Delete') {
      const item = filteredData?.[activeRowInput];
      setEditLineId(item?.productVariantId || item?.poFileLineId || '');
      setDeletedRowInput(itemIndex);
      onDelete();
    } else if (event.code === 'KeyR') {
      event.preventDefault();
      const selectedLine = filteredData[activeRowInput];
      if (selectedLine?.poFileLineId) {
        let val = selectedLine?.productVariantId
          ? selectedLine?.title
          : selectedLine?.uploadedProductName;
        setSearchKey(val);
        setSearchActive(true);
        searchInputRef?.current?.focus();
        setSelectedPoLineId(selectedLine.poFileLineId || '');
        onSearchHandler(val);
        setEditLineId(
          selectedLine?.productVariantId || selectedLine?.poFileLineId || ''
        );
      }
    } else if (event.ctrlKey && event.code === 'KeyF') {
      event.preventDefault();

      setSearchActive(true);
      searchInputRef?.current?.focus();

      setActiveRowInput(-1);
      setActiveInputType('price');
    }
  };

  const { action, ...rest } = columnConfigOrder;
  const viewConfig = { ...rest };
  const columnConfig = allowEdit ? columnConfigOrder : viewConfig;

  const tabData: Record<string, JSX.Element> = {
    products: (
      <ViewOrderTable
        columnConfig={columnConfig}
        data={filteredData || []}
        setData={setFilteredData}
        onReplace={(val: string, poFileLineId: string) => {
          // setSearchKey(val);
          setSearchActive(true);
          searchInputRef?.current?.focus();
          setSelectedPoLineId(poFileLineId);
          // onSearchHandler(val);
        }}
        onSave={onSave}
        editLineId={editLineId}
        setEditLineId={setEditLineId}
        onDelete={() => {
          setDeletedRowInput(activeRowInput);
          onDelete();
        }}
        saveLoading={saveLoading}
        isEdit={allowEdit}
        activeRowInput={activeRowInput}
        activeInputType={activeInputType}
        setActiveInputType={setActiveInputType}
        setActiveRowInput={setActiveRowInput}
        keyboardHandler={handleKeyPress}
        status={data?.status}
      />
    ),
    orderData: (
      <OrderRawData
        poFileId={data?.poFileId}
        customerId={customerId}
        lines={filteredData}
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

  const isCFAPermittedToCreateOrder = useGetIsUserPermitted([
    'sales_order_write',
  ]);

  const shouldApproveBeRendered = useMemo(() => {
    if (
      !['distributor', 'sales'].includes(loggedInUser) &&
      ['Submitted', 'AddingItems'].includes(data?.status)
    ) {
      return isCFAPermittedToCreateOrder && editLineId === -1;
    }
    return false;
  }, [loggedInUser, data?.status, isCFAPermittedToCreateOrder, editLineId]);

  const showNotify = useMemo(() => {
    return shouldApproveBeRendered && ['AddingItems'].includes(data?.status);
  }, [shouldApproveBeRendered, data?.status]);

  useEffect(() => {
    if (deletedRowInput !== -1) {
      if (deletedRowInput === filteredData?.length) {
        setActiveRowInput(filteredData?.length - 1);
      } else {
        setActiveRowInput(deletedRowInput);
      }
      setActiveInputType('price');
      setDeletedRowInput(-1);
    }
  }, [filteredData]);

  return _.isEmpty(data) ? (
    <section className="main-section" style={{ justifyContent: 'center' }}>
      <span
        className="comms-font-size-medium"
        style={{
          ...theme.fontConfig.regular,
          padding: 16,
          alignSelf: 'center',
        }}
      >
        Items are not available in this order.
      </span>
    </section>
  ) : (
    <>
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
                <div
                  className="search-replace-text-container"
                  style={{ width: 73 }}
                >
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
                    lines={filteredData}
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
            {fetchProductsResponse?.data?.products?.length === 0 &&
              searchActive && (
                <div className="product-list">
                  <span
                    style={{ ...theme.fontConfig.regular, paddingLeft: 10 }}
                  >
                    No products found
                  </span>
                </div>
              )}
          </div>
        </div>
        {tabData[selectedTab]}
      </section>
      {shouldApproveBeRendered && (
        <ApproveFooter
          orderSummaryDetails={{
            netOrderValue: data?.totalWithTax,
            schemeSavings: data?.discount,
          }}
          skuCount={Number(data?.skuCount || 0)}
          customerId={customerId}
          orderId={orderId}
          poFileId={data?.poFileId}
          onClose={onCloseActionDrawer}
          notifyToBuyerFlag={notifyToBuyerFlag}
          highlightBtn={highlightBtn}
          keyboardHandler={handleKeyPress}
          showNotify={showNotify}
          onSave={onSave}
          lineData={data}
          isZoAIScreen={isZoAIScreen}
          onOrderAccept={onOrderAccept}
          editOrderInParentDrawer={editOrderInParentDrawer}
        />
      )}
    </>
  );
};
