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
  isEdit: boolean;
  setIsEdit: (val: boolean) => void;
  getOrder: () => void;
  allowEdit: boolean;
  isPO: boolean;
}

export const OrderDetails: React.FC<OrderDetailsProps> = ({
  data,
  customerId,
  isEdit,
  setIsEdit,
  getOrder,
  allowEdit,
  isPO,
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
  const [editOrder, editOrderResponse] = useUpdateOrderByCfaMutation();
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
      if (!isEdit && value !== '') {
        const newData = data?.lines?.filter((item) => {
          return (
            item?.title
              ?.toLowerCase()
              ?.replace('  ', ' ')
              ?.includes(value?.toLowerCase()) ||
            item?.skuCode?.toLowerCase()?.includes(value?.toLowerCase())
          );
        });
        setFilteredData(newData);
      } else if (isEdit) {
        if (value === '') setProductsList([]);
        else {
          fetchProducts({
            workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
            params: { pageNo: 1, pageSize: 10, customerId: customerId },
            body: { searchKey: value },
          })
            .unwrap()
            .then((res) => {
              const data = res?.products?.map((x) => x.productVariants?.[0]);
              setProductsList(data);
            })
            .catch((e) => console.error(e));
        }
      } else {
        setFilteredData(data?.lines || []);
      }
    },
    isEdit ? 500 : 0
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

  const onSaveChanges = (isReplace?: boolean) => {
    const newLines = [...(filteredData || [])];
    const updatedLines: UpdatedLine[] = newLines
      ?.filter((item) => item?.isEdited)
      ?.map((line) => {
        const lineData: UpdatedLine = {
          quantity: line?.deleted
            ? '0'
            : line?.newQty?.toString() ?? line?.quantity?.toString() ?? '0',
        };
        if (line?.productVariantId)
          lineData.productVariantId = line.productVariantId;
        if (isReplace && line?.orderLineId)
          lineData.orderLineId = line.orderLineId;
        else if (line?.poFileLineId) lineData.poFileLineId = line.poFileLineId;
        return lineData;
      });

    if (updatedLines?.length) {
      const payload: UpdateOrderRequest = {
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        body: { customerId: customerId, lines: updatedLines },
      };
      if (updatedLines.some((x) => _.isUndefined(x.productVariantId)))
        payload.body.poFileId = data.poFileId;
      if (!updatedLines.every((x) => _.isUndefined(x.productVariantId)))
        payload.body.orderId = data.lines
          .find((x) => x.orderId)
          ?.orderId?.toString();
      editOrder(payload);
    }
    if (!updatedLines.length) {
      setIsEdit(false);
      setSearchActive(false);
    }
  };

  const columnConfig = isEdit ? editConfig : viewConfig;

  const tabData: Record<string, JSX.Element> = {
    products: (
      <ViewOrderTable
        columnConfig={columnConfig}
        data={filteredData || []}
        setData={(val) => {
          setFilteredData(val);
          keyboardHandler('blur', activeRowInput);
        }}
        isEdit={isEdit}
        activeRowInput={activeRowInput}
        keyboardHandler={keyboardHandler}
        onReplace={(val: string, poFileLineId: string) => {
          setSearchActive(true);
          setSearchKey(val);
          setSelectedPoLine(poFileLineId);
        }}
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

  const viewActionButtons: Record<
    string,
    {
      tooltip: string;
      icon: JSX.Element;
      onClick: () => void;
      isVisible: boolean;
    }
  > = {
    search: {
      tooltip: 'Search',
      icon: <COMMS_SVGS.Search width={24} />,
      onClick: () => setSearchActive(true),
      isVisible: true,
    },
    edit: {
      tooltip: 'Edit Order',
      icon: <COMMS_SVGS.EditIcon />,
      onClick: () => {
        setIsEdit(true);
        setSearchActive(true);
      },
      isVisible: allowEdit,
    },
  };

  const actionButtons: Record<
    string,
    { isVisible: boolean; style: React.CSSProperties; onClick: () => void }
  > = {
    cancel: {
      isVisible: isEdit,
      style: {
        border: `1px solid ${theme.secondary}`,
        backgroundColor: theme.primary,
        color: theme.secondary,
      },
      onClick: () => {
        setIsEdit(false);
        setSearchActive(false);
        setSearchKey('');
        setSelectedPoLine('');
      },
    },
    saveChanges: {
      isVisible: isEdit && allowEdit,
      style: {
        color: '#F2F2F2',
        background: theme.secondary,
        border: 'none',
      },
      onClick: () => {
        onSaveChanges(isReplace);
        setIsEdit(false);
        setSearchActive(false);
        setSearchKey('');
        setSelectedPoLine('');
      },
    },
  };

  useEffect(() => {
    if (editOrderResponse?.isSuccess) {
      getOrder();
    }
  }, [editOrderResponse]);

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
        {selectedTab === 'products' && (
          <div className="action-section">
            {isEdit
              ? Object.entries(actionButtons)
                  ?.filter((x) => x[1].isVisible)
                  ?.map(([buttonKey, { style, onClick }], index) => (
                    <button
                      key={index}
                      style={{
                        ...theme.fontConfig.regular,
                        ...style,
                      }}
                      onClick={onClick}
                    >
                      {_.startCase(_.camelCase(buttonKey))}
                    </button>
                  ))
              : Object.entries(viewActionButtons)
                  .filter((x) => x[1].isVisible)
                  .map(([buttonKey, { icon, onClick, tooltip }]) => (
                    <Tooltip
                      title={tooltip}
                      onMouseEnter={() => setHover(buttonKey)}
                      onMouseLeave={() => setHover('')}
                    >
                      <div
                        className="button"
                        onClick={onClick}
                        style={
                          buttonKey === hover
                            ? {
                                color: theme.secondary,
                                border: `1px solid ${theme.secondary}`,
                                background: `${theme.secondary}1A`,
                                cursor: 'pointer',
                              }
                            : {
                                border: '1px solid transparent',
                                cursor: 'pointer',
                              }
                        }
                      >
                        {icon}
                      </div>
                    </Tooltip>
                  ))}
          </div>
        )}
      </div>
      {tabData[selectedTab]}
    </section>
  );
};
