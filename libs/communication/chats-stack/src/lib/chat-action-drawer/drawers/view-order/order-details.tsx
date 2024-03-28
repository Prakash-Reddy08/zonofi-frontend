import { ThemeContext, debounce } from '@zonofi/shared';
import React, { KeyboardEvent, useEffect, useMemo, useState } from 'react';
import { SearchInputField } from './search-input-field';
import { ViewOrderTable } from './view-order-table';
import { OrderData, OrderDataLine } from './interface';
import _ from 'lodash';
import { COMMS_SVGS } from '@zonofi/communication-components';
import {
  ProductVariants,
  UpdateOrderRequest,
  UpdatedLine,
  getConfigByTableKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useGetCfaProductsListMutation,
  useGetProductsListMutation,
  useUpdateOrderByCfaMutation,
} from '@zonofi/seller-rtk-store';
import { Tooltip } from '@mui/material';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import { OrderRawData } from './order-raw-data';

interface OrderDetailsProps {
  data: OrderData;
  customerId: string;
  allowEdit: boolean;
  isPO: boolean;
  onSave: (id: number) => any;
  updateLines: (lines: OrderDataLine[]) => void;
  editLineId: number;
  setEditLineId: (val: number) => any;
  onDelete: () => any;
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
}) => {
  const { theme } = React.useContext(ThemeContext);
  const loggedInUser = useGetLoggedInUserType();

  const [selectedTab, setSelectedTab] = useState('products');
  const [hover, setHover] = useState('');
  const [activeRowInput, setActiveRowInput] = useState<number>();
  const [filteredData, setFilteredData] = useState<OrderDataLine[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');
  const [searchActive, setSearchActive] = useState(false);
  const [productsList, setProductsList] = useState<ProductVariants[]>([]);
  const [selectedPoLine, setSelectedPoLine] = useState('');
  const [isReplace, setIsReplace] = useState(false);

  const viewConfig = useAppSelector(getConfigByTableKey('chatActionViewOrder'));
  const editConfig = useAppSelector(
    getConfigByTableKey('chatActionViewOrderEdit')
  );
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchCustomerProducts] = useGetProductsListMutation();
  const [fetchCfaProducts] = useGetCfaProductsListMutation();
  const fetchProducts = useMemo(
    () =>
      loggedInUser === 'distributor' ? fetchCustomerProducts : fetchCfaProducts,
    [loggedInUser]
  );

  const onSearchHandler = debounce(
    (value: string) => {
      setSearchKey(value);
      // if (!isEdit && value !== '') {
      //   const newData = data?.lines?.filter((item) => {
      //     return (
      //       item?.title
      //         ?.toLowerCase()
      //         ?.replace('  ', ' ')
      //         ?.includes(value?.toLowerCase()) ||
      //       item?.skuCode?.toLowerCase()?.includes(value?.toLowerCase())
      //     );
      //   });
      //   setFilteredData(newData);
      // } else if (isEdit) {
      //   if (value === '') setProductsList([]);
      //   else {
      //     fetchProducts({
      //       workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
      //       params: { pageNo: 1, pageSize: 10, customerId: customerId },
      //       body: { searchKey: value },
      //     })
      //       .unwrap()
      //       .then((res) => {
      //         const data = res?.products?.map((x) => x.productVariants?.[0]);
      //         setProductsList(data);
      //       })
      //       .catch((e) => console.error(e));
      //   }
      // } else {
      //   setFilteredData(data?.lines || []);
      // }
    },
    // isEdit ? 500 : 0
    500
  );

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

  const columnConfig = viewConfig;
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
          setSearchActive(true);
          setSearchKey(val);
          setSelectedPoLine(poFileLineId);
        }}
        onSave={onSave}
        editLineId={editLineId}
        setEditLineId={setEditLineId}
        onDelete={onDelete}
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

  return (
    <section className="main-section">
      <div className="order-header">
        {selectedTab === 'products' && searchActive ? (
          <SearchInputField
            initialValue={searchKey}
            onSearchHandler={onSearchHandler}
            productList={productsList}
            orderlines={data.lines}
            poFileLineId={selectedPoLine}
            setIsReplace={setIsReplace}
          />
        ) : (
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
        )}
      </div>
      {tabData[selectedTab]}
    </section>
  );
};
