import { Drawer, Tooltip } from '@mui/material';
import {
  CreateOrderResponse,
  PoOrderDetailsResponse,
  UpdateOrderRequest,
  UpdatedLine,
  dispatch,
  getChatActionDrawer,
  getConfigByTableKey,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  updateActionToastData,
  updateChatActionDrawer,
  useAppSelector,
  useGetOrderDetailsMutation,
  useGetTrackPODetailsMutation,
  useUpdateOrderByCfaMutation,
  useUpdateOrderMutation,
  useUpdatePOStatusMutation,
} from '@zonofi/seller-rtk-store';
import {
  ChatActionType,
  Theme,
  ThemeContext,
  getFormattedAmount,
  colors,
  OrderStatusEnum,
  actionToastContent,
  MultiToastType,
  debounce,
} from '@zonofi/shared';
import React, { KeyboardEvent, useEffect, useMemo, useState } from 'react';
import './view-order.scss';
import _ from 'lodash';
import { COMMS_SVGS } from '@zonofi/communication-components';
import moment from 'moment';
import { OrderDataLine, ViewOrderTable } from './view-order-table';
import {
  useGetIsUserPermitted,
  useGetLoggedInUserType,
} from '@zonofi/seller-utilities';
import { Avatar } from '../../../avatar';

interface OrderData {
  skuCount: string;
  discount: number;
  tax: number;
  total: number;
  totalWithTax: number;
  invoiceNumber: string;
  invoiceValue: number;
  createdDate: string;
  lines: OrderDataLine[];
  importSource: string;
  poFileId: string;
  status: string;
  orderNumber?: string;
  customerId: string;
  customerName: string;
}

export const ChatActionViewOrderDrawer: React.FC = () => {
  const { theme } = React.useContext(ThemeContext);
  const loggedInUser = useGetLoggedInUserType();

  const [isEdit, setIsEdit] = useState(false);
  const [searchActive, setSearchActive] = useState(false);
  const [selectedTab, setSelectedTab] = useState('products');
  const [data, setData] = useState<OrderData>();
  const [hover, setHover] = useState('');
  const [activeRowInput, setActiveRowInput] = useState<number>();
  const [filteredData, setFilteredData] = useState<OrderDataLine[]>([]);
  const [searchKey, setSearchKey] = useState<string>('');

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const [fetchOrder] = useGetOrderDetailsMutation();
  const [fetchPoFile] = useGetTrackPODetailsMutation();
  const [approveOrder, approveOrderResponse] = useUpdateOrderMutation();
  const [approvePo, approvePoResponse] = useUpdatePOStatusMutation();
  const [editOrder, editOrderResponse] = useUpdateOrderByCfaMutation();
  const viewConfig = useAppSelector(getConfigByTableKey('chatActionViewOrder'));
  const editConfig = useAppSelector(
    getConfigByTableKey('chatActionViewOrderEdit')
  );

  const { open, entityId: orderId, customerId } = actionDrawer;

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

  const onCloseActionDrawer = () => {
    dispatch(
      updateChatActionDrawer({
        open: false,
        type: ChatActionType.VIEW_ORDER,
        suggestions: [],
        entityId: null,
        customerId: undefined,
        timetoken: '',
      })
    );
    setData(undefined);
  };

  const getOrder = async () => {
    if (_.isNaN(Number(orderId))) {
      await fetchPoFile({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        body: {
          includeInvoice: true,
          includeTax: true,
          pofileId: String(orderId),
        },
      })
        .unwrap()
        .then((response) => {
          const data = extractDataFromPO(response);
          setData(data);
        });
    } else {
      fetchOrder({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        orderId: Number(orderId),
        dispatchFilters: false,
        body: {
          includeInvoice: true,
          includeTax: true,
          includeCustomer: true,
          includePromotions: true,
          customerId,
        },
      })
        .unwrap()
        .then((response) => {
          const data = extractDataFromOrder(response);
          setData(data);
        });
    }
  };

  const onSaveChanges = () => {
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
        if (!line?.productVariantId && line?.orderLineId)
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

  const summaryData = [
    { header: 'SKU Count', value: data?.skuCount || '0' },
    {
      header: 'Total Order Value',
      value: getFormattedAmount(data?.total - data?.discount),
    },
    {
      header: '(-) Scheme Savings',
      value: getFormattedAmount(data?.discount),
      color: '#6BBE4E',
    },
    {
      header: '(+) Tax',
      value: getFormattedAmount(data?.tax || 0),
      color: '#EA0500',
    },
    {
      header: '(=) Net Order Value',
      value: getFormattedAmount(data?.totalWithTax),
      color: '#E6A000',
    },
    {
      header: 'Invoice Value',
      value: getFormattedAmount(data?.invoiceValue),
    },
  ];

  const columnConfig = isEdit ? editConfig : viewConfig;

  React.useEffect(() => {
    if (approveOrderResponse?.isSuccess || approvePoResponse?.isSuccess) {
      const actionToastContentData = actionToastContent({
        actionPerformed: 'approved',
        entity: 'order',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
      onCloseActionDrawer();
    }
  }, [approveOrderResponse, approvePoResponse]);

  const handleApprove = () => {
    if (_.isNaN(Number(orderId))) {
      approvePo({
        sellerWorkspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
        customerId: customerId,
        poFileId: orderId?.toString(),
        status: 'Approved',
      });
    } else {
      approveOrder({
        workspaceId: workspaceId,
        body: [
          {
            orderId: Number(orderId),
            status: OrderStatusEnum.APPROVED,
          },
        ],
      });
    }
  };

  useEffect(() => {
    if (open) getOrder();
    else setData(undefined);
  }, [orderId, open, isEdit]);

  useEffect(() => {
    if (
      editOrderResponse?.isSuccess ||
      approvePoResponse?.isSuccess ||
      approveOrderResponse?.isSuccess
    ) {
      getOrder();
    }
  }, [approveOrderResponse, approvePoResponse, editOrderResponse]);

  const isCustomerPermittedToCreateOrder = useGetIsUserPermitted([
    'order_write',
  ]);
  const isCFAPermittedToCreateOrder = useGetIsUserPermitted([
    'sales_order_write',
  ]);

  const allowEdit = useMemo(() => {
    if (
      loggedInUser === 'distributor' &&
      data?.status === OrderStatusEnum.ADDING_ITEMS
    ) {
      return isCustomerPermittedToCreateOrder;
    }
    if (loggedInUser !== 'distributor' && data?.status === 'Submitted') {
      return isCFAPermittedToCreateOrder;
    }
    return false;
  }, [
    loggedInUser,
    data?.status,
    isCustomerPermittedToCreateOrder,
    isCFAPermittedToCreateOrder,
  ]);

  const shouldApproveBeRendered = useMemo(() => {
    if (loggedInUser !== 'distributor' && data?.status === 'Submitted') {
      return isCFAPermittedToCreateOrder && !isEdit;
    }
    return false;
  }, [loggedInUser, data?.status, isCFAPermittedToCreateOrder, isEdit]);

  const tabs: Record<string, JSX.Element> = {
    products: (
      <ViewOrderTable
        columnConfig={columnConfig}
        data={filteredData || []}
        setData={(val) => {
          setFilteredData(val);
          keyboardHandler('blur', activeRowInput);
        }}
        isEdit={isEdit}
        setIsEdit={setIsEdit}
        onSaveChanges={onSaveChanges}
        searchKey={searchKey}
        activeRowInput={activeRowInput}
        keyboardHandler={keyboardHandler}
      />
    ),
    orderData: <div>Order Data</div>,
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
      icon: (
        <COMMS_SVGS.Search width={24} onClick={() => setSearchActive(true)} />
      ),
      onClick: () => {},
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
      isVisible: searchActive,
      style: {
        border: `1px solid ${theme.secondary}`,
        backgroundColor: theme.primary,
        color: theme.secondary,
      },
      onClick: () => {
        setIsEdit(false);
        setSearchActive(false);
        setSearchKey('');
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
        onSaveChanges();
        setIsEdit(false);
        setSearchActive(false);
        setSearchKey('');
      },
    },
  };

  const onSearchHandler = debounce(
    (value: string) => {
      if (!isEdit && value !== '') {
        setSearchKey(value);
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
      } else {
        setSearchKey(value);
        setFilteredData(data?.lines || []);
      }
    },
    isEdit ? 500 : 0
  );

  useEffect(() => {
    if (data?.lines?.length !== 0) {
      setFilteredData(data?.lines || []);
    }
  }, [data]);

  return (
    <Drawer
      open={open}
      onClose={onCloseActionDrawer}
      anchor="right"
      PaperProps={{
        sx: { left: 520, overflowX: 'hidden', zIndex: 999999 },
      }}
      id="chat-drawer-root"
    >
      <main className="order-container">
        <section className="header-section">
          <div className="header-content">
            <div className="title" style={theme.fontConfig.regular}>
              Order Details of{' '}
              {data?.customerName && (
                <span className="customer">
                  <Avatar
                    id={data?.customerId}
                    size={'x_mini'}
                    title={data?.customerName}
                  />
                  <span
                    style={{
                      ...theme.fontConfig.regular,
                      color: theme.text.primary,
                      marginLeft: -4,
                    }}
                  >
                    {data?.customerName}
                  </span>
                </span>
              )}
            </div>
            <div
              className="sub-title"
              style={{
                ...theme.fontConfig.semiBold,
                color: theme.text.primary,
              }}
            >
              <div className="sub-title-item">
                <COMMS_SVGS.DateSkyBg />
                {moment(data?.createdDate).format('D MMM YYYY, hh:mm')}
              </div>
              <div className="sub-title-item">
                <COMMS_SVGS.ThreadOrangeBg />
                {data?.orderNumber && (
                  <div style={theme.fontConfig.semiBold}>
                    {`Order No: ${data?.orderNumber || '-'}`}
                  </div>
                )}
              </div>
              {data?.status && (
                <div className="tag" style={theme.fontConfig.bold}>
                  {data.status}
                </div>
              )}
            </div>
          </div>
          <COMMS_SVGS.CloseCross
            color={colors.gray.primary}
            onClick={onCloseActionDrawer}
            style={{ cursor: 'pointer' }}
          />
        </section>
        <section className="summary-section">
          {summaryData.map(({ header, value, color }, index) => (
            <div style={{ display: 'flex', flex: 1 }} key={index}>
              <div className="item">
                <div
                  style={{
                    ...theme.fontConfig.regular,
                    color: colors.gray.primary,
                    fontSize: 12,
                    lineHeight: '20px',
                  }}
                >
                  {header}
                </div>
                <div
                  style={{
                    ...theme.fontConfig.regular,
                    fontWeight: 600,
                    lineHeight: '20px',
                    color: color || theme.text.primary,
                  }}
                >
                  {value}
                </div>
              </div>
              {index !== summaryData.length - 1 && (
                <div
                  style={{
                    width: '2px',
                    backgroundColor: colors.gray.opacity20,
                  }}
                />
              )}
            </div>
          ))}
        </section>
        <section className="main-section">
          <div className="order-header">
            {selectedTab === 'products' && searchActive ? (
              <SearchInputField
                onSearchHandler={onSearchHandler}
                theme={theme}
              />
            ) : (
              <div className="tab-navigator">
                {Object.keys(tabs).map((tab, index) => (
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
                {searchActive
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
                                  }
                                : {}
                            }
                          >
                            {icon}
                          </div>
                        </Tooltip>
                      ))}
              </div>
            )}
          </div>
          {tabs[selectedTab]}
        </section>
        {shouldApproveBeRendered && (
          <footer>
            <div>
              <span
                style={{
                  ...theme.fontConfig.semiBold,
                  color: theme.text.primary,
                  ...grandientText,
                }}
              >
                {data?.skuCount || 0}
              </span>
              <span
                style={{
                  ...theme.fontConfig.regular,
                  color: theme.text.primary,
                }}
              >
                {'  '}
                {`Product${Number(data?.skuCount || 0) > 1 ? 's' : ''}`}
              </span>
            </div>
            <div className="button-container">
              {/* <button style={{ border: '1px solid #EA0500', color: '#EA0500' }}>
                <COMMS_SVGS.CloseCross />
                Reject
              </button> */}
              <button
                style={{ backgroundColor: '#4481B4', color: '#FFFFFF' }}
                onClick={handleApprove}
              >
                <COMMS_SVGS.DoneTick />
                Approve
              </button>
            </div>
          </footer>
        )}
      </main>
    </Drawer>
  );
};

const extractDataFromOrder = (data: CreateOrderResponse): OrderData => {
  const {
    skucount,
    discount,
    totalWithTax,
    invoiceSummary,
    createdAt,
    lines,
    id: orderId,
    poFile,
    status,
    refOrderNumber,
    taxAmount,
    customerName,
    customerId,
    total,
  } = data || {};
  const orderlines: OrderDataLine[] = lines?.map((line) => {
    const {
      productVariant,
      minOrderQty,
      quantity,
      unitPrice,
      linePriceWithTax,
      id: orderLineId,
      poFileLineId,
    } = line || {};
    return {
      skuCode: productVariant?.sku || '-',
      title: productVariant?.translations?.[0]?.name || '-',
      moq: minOrderQty,
      quantity,
      price: Number(unitPrice),
      total: Number(linePriceWithTax),
      orderId,
      orderLineId,
      poFileLineId,
      newQty: quantity,
      productVariantId: productVariant?.id,
      deleted: false,
      isEdited: false,
    };
  });

  return {
    skuCount: skucount?.toString(),
    discount: Number(discount),
    totalWithTax: Number(totalWithTax),
    invoiceNumber: '-',
    invoiceValue: Number(invoiceSummary?.totalAmount),
    createdDate: createdAt,
    lines: orderlines,
    importSource: poFile?.importSource,
    poFileId: poFile?.id,
    status:
      status === OrderStatusEnum.SUBMITTED_BY_CUSTOMER ? 'Submitted' : status,
    orderNumber: refOrderNumber,
    tax: Number(taxAmount),
    customerId,
    customerName,
    total: Number(total),
  };
};

const extractDataFromPO = (data: PoOrderDetailsResponse): OrderData => {
  const {
    skuCount,
    discount,
    totalWithTax,
    invoiceSummary,
    uploadedDate,
    lines,
    importSource,
    pofileId,
    orderState,
    refOrderNumber,
    tax,
    customerId,
    orderedBy,
    total,
  } = data || {};
  const polines: OrderDataLine[] = lines?.map((line) => {
    const {
      productVariant,
      MOQ,
      unitPrice,
      quantity,
      linePriceWithTax,
      orderId,
      orderLineId,
      poFileLineId,
      productVariantId,
      distributorProductName,
    } = line || {};
    return {
      skuCode: productVariant?.sku || '-',
      title:
        productVariant?.translations?.[0]?.name ||
        distributorProductName ||
        '-',
      moq: MOQ || productVariant?.MOQ || 1,
      price: Number(unitPrice),
      quantity,
      total: Number(linePriceWithTax),
      orderId,
      orderLineId,
      poFileLineId,
      newQty: quantity,
      productVariantId,
      deleted: false,
      isEdited: false,
    };
  });

  return {
    skuCount: skuCount,
    discount: Number(discount),
    totalWithTax: Number(totalWithTax),
    invoiceNumber: '-',
    invoiceValue: Number(invoiceSummary?.totalAmount),
    createdDate: uploadedDate,
    lines: polines,
    importSource,
    poFileId: pofileId,
    status:
      orderState === OrderStatusEnum.SUBMITTED_BY_CUSTOMER
        ? 'Submitted'
        : orderState,
    orderNumber: refOrderNumber,
    tax: Number(tax),
    customerId,
    customerName: orderedBy,
    total: Number(total),
  };
};

const grandientText: React.CSSProperties = {
  fontSize: 28,
  backgroundClip: 'text',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  MozBackgroundClip: 'text',
  lineHeight: '0.8',
  background: 'linear-gradient(76deg, #cc3334, #8546db, #2b9ad9)',
  // @ts-ignore
  '-webkit-background-clip': 'text',
  '-webkit-text-fill-color': 'transparent',
};

const SearchInputField = ({
  onSearchHandler,
  theme,
}: {
  onSearchHandler: (value: string) => void;
  theme: Theme;
}) => {
  const [val, setVal] = useState<string>('');

  return (
    <div className="search_bar">
      <COMMS_SVGS.Search className="icon" />
      <input
        onChange={(e) => {
          setVal(e.target.value);
          onSearchHandler(e.target.value);
        }}
        placeholder={'Search SKU, Product Name'}
        style={theme.fontConfig.regular}
        value={val}
      />
      {val?.length !== 0 && (
        <COMMS_SVGS.CloseCross
          className="close-icon"
          onClick={() => {
            setVal('');
            onSearchHandler('');
          }}
        />
      )}
    </div>
  );
};
