import React, { useContext, useState, useRef, useEffect, useMemo } from 'react';
import {
  ThemeContext,
  SHARED_SVGS,
  AllInclusiveTable,
  scrollToItem,
  KeyboardItemMetaData,
  KeyboardAction,
  CustomPopUp,
  Tag,
  TableSkeleton,
  TostMsg,
  CustomSvg,
  globalStyles,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import {
  useAppSelector,
  getConfigByTableKey,
  Product,
  getCurrentChannel,
  getPrincipalWorkspaceDetails,
  SchemeTypes,
  ListInputItemOptions,
  StringInputItemOptions,
  getPaginationKey,
  updatePaginationKey,
  dispatch,
  getSearchKey,
  getAppliedFilters,
  getSelectedFilterIds,
  useGetCfaProductsListMutation,
  ChannelTypeEnum,
  getSearchActive,
  useUpdateActiveOrderItemMutation,
  POLineData,
  ProductVariants,
  useCheckoutOrdersMutation,
  OrderImportSourceEnum,
  useLazyListCartQuery,
  getActivePoOrderFiles,
  updateChatActionDrawer,
  PoFile,
  getActivePOOrderLines,
} from '@zonofi/seller-rtk-store';
import { ChatActionType, MessageType } from '@zonofi/common';

import { useReactTableCell } from '@zonofi/seller-utilities';
import { getFormattedAmount, titleTruncate } from '@zonofi/common';
import _ from 'lodash';
import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
  OfferTooltip,
} from '@zonofi/seller-design-system';

interface ChatDrawerForCreateOrderProps {
  onCloseDrawer: () => void;
  publishMessage: (type: MessageType, data: File, text?: string) => void;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  setSelectedIds: React.Dispatch<React.SetStateAction<number[]>>;
  selectedIds: number[];
}

export const ChatDrawerCreateOrderProductListTab: React.FC<
  ChatDrawerForCreateOrderProps
> = ({
  onCloseDrawer,
  publishMessage,
  setToastMsg,
  setSelectedIds,
  selectedIds,
}) => {
  const activePOOrder = useAppSelector(getActivePoOrderFiles);
  const { theme } = useContext(ThemeContext);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const pagination = useAppSelector(getPaginationKey);
  const [fetchProducts, productsResponse] = useGetCfaProductsListMutation();
  const currentChannel = useAppSelector(getCurrentChannel);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const isSearchActive = useAppSelector(getSearchActive);
  const searchKey = useAppSelector(getSearchKey);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination ?? 20);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const containerRef = useRef<any>(null);
  const listItemRefs = useRef<any[]>([]);
  const [selectedCartIds, setSelectedCartIds] = useState<number[]>([]);
  const [postCart, cartResponse] = useUpdateActiveOrderItemMutation();
  const [selectedRows, setSelectedRows] = useState<ProductVariants[]>([]);
  const orderLines = useAppSelector(getActivePOOrderLines);
  const [isViewSummary, setIsViewSummary] = useState<boolean>(false);
  const [selectedFileIds, setSelectedFileIds] = useState<string[]>([]);
  const [post, response] = useCheckoutOrdersMutation();
  const [listCartOfCustomer] = useLazyListCartQuery();

  const [keyboardItemMetaData, setKeyboardItemMetaData] =
    useState<KeyboardItemMetaData>({
      keyboardAction: KeyboardAction.null,
      keyboardCallback: () => {},
      keyboardActiveIndex: 0,
      itemIndex: 0,
    });

  const columnConfig = useAppSelector(
    getConfigByTableKey('chatActionCreateOrder')
  );

  const postAddToCartItems = () => {
    postCart({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      body: {
        customerId: currentChannel?.customerId,
        sellerWorkspaceId: selectedPrincipal?.sellerId,
        lines: selectedRows.map((row) => ({
          productVariantId: row?.id,
          quantity: row?.minOrderQty,
          operator: 'add',
        })),
      },
    });
  };

  React.useMemo(() => {
    const manualOrdersData = activePOOrder
      ? activePOOrder?.filter(
          (x) => x.importSource === OrderImportSourceEnum.MANUAL
        )
      : [];
    if (manualOrdersData) {
      setSelectedFileIds(manualOrdersData?.map((x) => x.id));
    }
  }, [activePOOrder]);

  const checkout = () => {
    post({
      sellerWorkspaceId: selectedPrincipal?.sellerId,
      customerId: currentChannel?.customerId,
      poFileIds: selectedFileIds,
    });
  };

  const fetchProductDetails = () => {
    const selectedFilters = appliedFilters?.listInputItem
      ? Object.entries(appliedFilters?.listInputItem)
      : [];
    const skuCode = appliedFilters?.stringInputItem
      ? appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]
      : '';
    const findSchemes = selectedFilters.find((x) => x[0] === 'Scheme Type');

    const selectedSchemes = !_.isUndefined(findSchemes) ? findSchemes[1] : [];
    fetchProducts({
      workspaceId: selectedPrincipal?.sellerId,
      params: {
        pageNo: pageNo,
        pageSize: pageSize,
        ...(currentChannel.type === ChannelTypeEnum.CUSTOMERTHREAD
          ? { customerId: currentChannel?.customerId }
          : {}),
      },
      body: {
        searchKey: searchKey,
        includeFacets: true,
        skuCode: skuCode,
        includeDivisions: true,
        includeCategoryCodesList: true,
        includeCfas: true,
        sortDirection: sortDirection,
        categoryCodes: getSelectedIds(ListInputItemOptions.categories),
        divisionIds: getSelectedIds(ListInputItemOptions.divisions),
        cfaIds: getSelectedIds(ListInputItemOptions.cfa),
        customerId: currentChannel?.customerId,
        schemeType: selectedSchemes
          ?.filter((x) => x.selected)
          .map((x) => {
            if (x.value === 'Free Product') {
              return 'buy_x_get_y_free';
            } else {
              return 'product_discount';
            }
          }),
        sortBy: sortBy,
      },
      dispatchFilter: true,
    });
  };

  const handleKeyDown = (event: KeyboardEvent) => {
    // Product list handler
    const container = containerRef.current;

    if (container) {
      let newCurrentIndex = keyboardItemMetaData.keyboardActiveIndex;
      if (event.shiftKey && event.code === 'Tab') {
        event.preventDefault();
        if (keyboardItemMetaData.keyboardActiveIndex !== 0) {
          newCurrentIndex = Math.max(
            keyboardItemMetaData.keyboardActiveIndex - 1,
            -1
          );
          setKeyboardItemMetaData((prevState) => {
            return {
              ...prevState,
              keyboardActiveIndex: newCurrentIndex,
              keyboardAction: KeyboardAction.null,
            };
          });
          scrollToItem(containerRef, listItemRefs, newCurrentIndex);
        }
      } else if (event.key === 'Tab') {
        event.preventDefault();
        newCurrentIndex = Math.min(
          keyboardItemMetaData.keyboardActiveIndex + 1,
          (productsResponse?.data?.products?.length ?? 0) - 1
        );
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardActiveIndex: newCurrentIndex,
            keyboardAction: KeyboardAction.null,
          };
        });
        scrollToItem(containerRef, listItemRefs, newCurrentIndex);
      } else if (event.code === 'Enter') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAction: KeyboardAction.Enter,
          };
        });
      } else if (event.code === 'Delete') {
        event.preventDefault();
        setKeyboardItemMetaData((prevState) => {
          return {
            ...prevState,
            keyboardAction: KeyboardAction.Delete,
          };
        });
      }
    }
  };

  const selectedData =
    productsResponse?.data?.products?.map((x) => x?.productVariants?.[0]?.id) ??
    [];

  const checkboxData = {
    checkboxIcon:
      selectedIds?.length > 0
        ? selectedData?.every((x) => selectedIds?.includes(x))
          ? SHARED_SVGS.CheckBoxBlueSVG
          : SHARED_SVGS.Neutral
        : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      if (selectedData?.every((x) => selectedIds?.includes(x))) {
        setSelectedIds(selectedIds?.filter((x) => !selectedData?.includes(x)));
        setSelectedRows(
          selectedRows?.filter((x) => !selectedData?.includes(x?.id))
        );
      } else {
        const selectedRowData =
          productsResponse?.data?.products?.map(
            (x) => x?.productVariants?.[0]
          ) ?? [];
        selectedData && setSelectedIds([...selectedIds, ...selectedData]);
        setSelectedRows([...selectedRows, ...selectedRowData]);
      }
    },
  };

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const renderProductListHeader = () => (
    <div className="create-order-product-list-header">
      <CustomHeader
        left={['heading']}
        right={['search', 'filter', 'break', 'pagination']}
        heading={{
          text: 'Products',
          fontSize: 16,
        }}
        subHeading={{
          text: 'Search and Add Products',
          fontSize: 12,
          textColor: '#676769',
        }}
        pagination={{
          startRecord: productsResponse?.data?.startRecord ?? 0,
          endRecord: productsResponse?.data?.endRecord ?? 0,
          totalRecords: productsResponse?.data?.total ?? 0,
          setPageNo: setPageNo,
          pageNo: pageNo,
          lastPage: Math.ceil(
            productsResponse?.data?.total
              ? productsResponse?.data?.total
              : 0 / pageSize
          ),
          setPageSize: onSelectPage,
          pageSize: pageSize,
        }}
        filter={{
          stringInputItemOptions: [StringInputItemOptions.skuCode],
          listInputItemOptions: [
            ListInputItemOptions.activeStatus,
            ListInputItemOptions.divisions,
            ListInputItemOptions.categories,
            ListInputItemOptions.cfa,
            ListInputItemOptions.schemeType,
          ],
        }}
        search={{
          searchData: [],
          handleKeyEnter: () => {},
          showSearchCard: false,
          isLoading: false,
          placeholderText: 'Search by Product Name, SKU Code',
          searchKeyboardHandler: true,
        }}
        iconViewColor={theme.table.linearGradient.primary}
      />
    </div>
  );

  const getProductTitle = (
    name: string,
    isActiveForOrder: boolean,
    id: number
  ) => (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <p
        style={{
          color: theme.text.primary,
          fontFamily: theme.fontConfig.regular.fontFamily,
          padding: 0,
          margin: 0,
          marginBottom: 3,
          marginRight: 5,
        }}
        id="generic-table-cell-text"
      >
        {name}
      </p>
    </div>
  );

  const getTag = (text: string, image: string, index: number) => {
    return (
      <Tag
        key={index}
        variant="small"
        style={{
          text: theme.text.primary,
          borderColor: theme.disabledButton.background,
          backgroundColor: theme.primary,
          borderRadius: 4,
        }}
        label={text}
        iconLeft={
          <img
            alt=""
            src={image}
            style={{
              alignSelf: 'center',
              height: 10,
              width: 10,
              padding: 3,
            }}
          />
        }
      />
    );
  };

  const filteredDataList = useMemo(() => {
    return isViewSummary
      ? productsResponse?.data?.products?.filter((x) => {
          const productInACart =
            orderLines.find(
              (y: POLineData) =>
                Number(y?.productVariantId) === x?.productVariants?.[0]?.id
            )?.quantity || 0;

          return productInACart !== 0;
        })
      : productsResponse?.data?.products;
  }, [productsResponse, orderLines, isViewSummary]);

  const getRowCellDataMap = (product: Product[]) => {
    return product?.map((x, index) => {
      const product = x?.productVariants?.[0];

      let allOffers = [
        ...(product?.promotions ?? []),
        ...(product?.collections ?? []),
      ];

      if (product?.isSpecial) {
        allOffers = ['isSpecial', ...allOffers];
      }

      const productInACart =
        orderLines.find(
          (x: POLineData) => Number(x?.productVariantId) === product?.id
        )?.quantity || 0;

      const additionalOffers = allOffers?.slice(2);

      const cfaIds = product?.cfas ? product?.cfas?.map((x) => x?.cfaId) : [];
      const isActiveForOrder = product?.isActiveForOrderCfaIds
        ? product?.isActiveForOrderCfaIds?.some((x) => cfaIds?.includes(x))
        : true;

      return {
        id: product?.id,
        skuCode: {
          title: product.sku,
          image: isViewSummary ? (
            <div style={{ paddingLeft: 9 }} />
          ) : (
            <div
              onClick={() => {
                if (productInACart === 0) {
                  if (selectedIds?.includes(product?.productVariantId)) {
                    setSelectedIds(
                      selectedIds?.filter(
                        (x) => x !== product?.productVariantId
                      )
                    );
                    setSelectedRows(
                      selectedRows?.filter((x) => x?.id !== product?.id)
                    );
                  } else {
                    setSelectedIds([...selectedIds, product?.productVariantId]);
                    setSelectedRows([...selectedRows, product]);
                  }
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
                cursor: productInACart === 0 ? 'pointer' : 'default',
              }}
            >
              <img
                src={
                  productInACart === 0
                    ? selectedIds?.includes(product?.productVariantId)
                      ? SHARED_SVGS.CheckBoxBlueSVG
                      : SHARED_SVGS.CheckBoxDefault
                    : SHARED_SVGS.ChechBoxGreySVG
                }
                style={{
                  height: 15,
                  width: 15,
                }}
                alt=""
              />
            </div>
          ),
          isHyperLink: false,
          navigate: () => {},
          textOverflowLimit: 50,
        },
        productTitle: [
          product?.name && !_.isEmpty(product?.name) ? (
            product?.name?.length < 22 ? (
              getProductTitle(product?.name, isActiveForOrder, product?.id)
            ) : (
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <CustomPopUp
                  icon={
                    <p
                      style={{
                        color: isActiveForOrder
                          ? theme.text.primary
                          : '#808285',

                        fontFamily: theme.fontConfig.regular.fontFamily,
                        padding: 0,
                        margin: 0,
                        marginBottom: 3,
                        marginRight: 5,
                      }}
                      id="generic-table-cell-text"
                    >
                      {titleTruncate(product.name ?? '-', 30)}
                    </p>
                  }
                  arrow={true}
                  color={'#9399B0'}
                  event={'hover'}
                  content={
                    <div
                      style={{
                        color: '#fff',
                        fontSize: 16,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                      }}
                    >
                      {product?.name}
                    </div>
                  }
                  padding={'10px'}
                  border={{
                    borderRadius: 3,
                  }}
                />
                {/* {!isActiveForOrder && renderLock(product?.id)} */}
              </div>
            )
          ) : (
            '-'
          ),
          !_.isEmpty(allOffers) ? (
            <div
              style={{
                flexDirection: 'row',
                display: 'flex',
                marginLeft: -4,
              }}
            >
              {allOffers.slice(0, 2).map((item, index) => {
                if (_.isString(item)) {
                  return item === 'isSpecial'
                    ? getTag('Special Product', SHARED_SVGS.Special, index)
                    : item?.toLowerCase() === 'new'
                    ? getTag(
                        item,
                        item?.toLowerCase() === 'new'
                          ? SHARED_SVGS.New
                          : SHARED_SVGS.Folder,
                        index
                      )
                    : null;
                } else
                  return (
                    <OfferTooltip
                      variant={
                        item?.promotionType === SchemeTypes.BUYXGETY
                          ? 'Free Product'
                          : 'Discount'
                      }
                      text={
                        item?.promotionType === SchemeTypes.BUYXGETY
                          ? `Buy ${item?.minQtyASC} Qty, get ${item?.freeQtyASC} free`
                          : `Buy ${item?.minQtyASC} Qty, get ${item?.discount} % off`
                      }
                      promotionId={item?.id}
                    />
                  );
              })}
              {!_.isEmpty(additionalOffers) ? (
                <CustomPopUp
                  icon={
                    <p
                      style={{
                        fontSize: 14,
                        color: theme.text.primary,
                        fontFamily: theme.fontConfig.regular.fontFamily,
                        padding: 0,
                        margin: 0,
                        marginBottom: 3,
                        cursor: 'pointer',
                      }}
                    >
                      {`+ ${additionalOffers?.length}`}
                    </p>
                  }
                  event="hover"
                  content={
                    <div
                      style={{
                        flexDirection: 'row',
                        display: 'flex',
                      }}
                    >
                      {additionalOffers.map((item, index) => {
                        if (_.isString(item)) {
                          return getTag(
                            item,
                            item === 'New'
                              ? SHARED_SVGS.New
                              : SHARED_SVGS.Folder,
                            index
                          );
                        } else {
                          return (
                            <OfferTooltip
                              variant={
                                item?.promotionType === SchemeTypes.BUYXGETY
                                  ? 'Free Product'
                                  : 'Discount'
                              }
                              promotionId={item?.id}
                            />
                          );
                        }
                      })}
                    </div>
                  }
                />
              ) : null}
            </div>
          ) : null,
        ],
        price: getFormattedAmount(product.price ?? 0),
        addToCart: {
          ...product,
          keyboardItemMetaData: { ...keyboardItemMetaData, itemIndex: index },
          customerId: currentChannel?.customerId,
          defaultMOQ:
            product?.minOrderQty ?? product?.promotions?.[0]?.minQtyASC,
          onSuccessDeletedToCart: () => {
            setSelectedCartIds([...selectedCartIds, product?.productVariantId]);
            // fetchProductDetails()
          },
          onSuccessAddedToCart: () => {
            setSelectedCartIds(
              selectedCartIds?.filter((x) => x !== product?.productVariantId)
            );
            // fetchProductDetails()
          },
        },
      };
    });
  };

  const updatedColumnConfig = isViewSummary
    ? {
        ...columnConfig,
        skuCode: {
          name: 'SKU Code',
          field: 'checkboxNavigate',
          isCheckboxField: false,
        },
      }
    : columnConfig;

  const columns = useReactTableCell(
    updatedColumnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    () => {},
    checkboxData
  );

  const tableParams = useMemo(() => {
    return {
      containerRef: containerRef,
      currentActiveIndex: keyboardItemMetaData.keyboardActiveIndex,
      listItemRefs: listItemRefs,
    };
  }, [containerRef, keyboardItemMetaData, listItemRefs]);

  useEffect(() => {
    if (_.isEmpty(selectedCartIds)) {
      setIsViewSummary(false);
    }
  }, [selectedCartIds]);

  useEffect(() => {
    if (_.isEmpty(selectedCartIds)) {
      setIsViewSummary(false);
    }
  }, [selectedCartIds]);
  useEffect(() => {
    if (!cartResponse?.isLoading) {
      setSelectedIds([]);
      setSelectedRows([]);
    }
  }, [cartResponse]);

  useEffect(() => {
    const productVariantIds = productsResponse?.data?.products?.map(
      (x) => x?.productVariants?.[0]?.id
    );
    const tempSelectedIds = productVariantIds?.filter((productVariantId) => {
      const productInCart = orderLines?.find(
        (x: POLineData) =>
          x?.productVariantId === productVariantId ||
          x?.product?.productVariantId === productVariantId
      )?.quantity;

      return productInCart;
    });

    const tempSelectedRows = selectedRows?.filter(
      (row) => tempSelectedIds && tempSelectedIds.includes(row.id)
    );
    setSelectedCartIds(tempSelectedIds || []);
    setSelectedRows(tempSelectedRows);
  }, [productsResponse, orderLines]);

  useEffect(() => {
    setSelectedRows([]);
  }, [pageNo]);

  useEffect(() => {
    fetchProductDetails();
  }, [
    searchKey,
    sortBy,
    sortDirection,
    pageNo,
    pageSize,
    Object.keys(appliedFilters)?.length && appliedFilters,
  ]);

  useEffect(() => {
    if (!isSearchActive) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [productsResponse, keyboardItemMetaData, isSearchActive]);

  useEffect(() => {
    setPageNo(1);
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  useEffect(() => {
    if (response?.isSuccess) {
      dispatch(
        updateChatActionDrawer({
          open: false,
          type: ChatActionType.DETAILS,
          suggestions: [],
          // entityId: null,
          tab: 0,
          customerId: '',
          timetoken: '',
        })
      );
    }
  }, [response]);

  useEffect(() => {
    listCartOfCustomer({
      workspaceId: selectedPrincipal?.sellerId,
      body: {
        customerId: currentChannel?.customerId,
        includeActiveOrders: true,
        includeSummary: true,
      },
    });
  }, []);

  console.log('orderLines: ', orderLines);

  return (
    <>
      {renderProductListHeader()}
      <AppliedSmartFilterView />
      {productsResponse?.isLoading ? (
        <TableSkeleton columnCount={5} />
      ) : _.isEmpty(productsResponse?.data?.products) ||
        _.isUndefined(productsResponse?.data?.products) ? (
        <EmptyView
          image={SHARED_SVGS.NoProducts}
          header={'No products available.'}
          subHeader={
            'Kindly contact your Principal or support team to enable product catalogue.'
          }
        />
      ) : (
        <AllInclusiveTable
          columns={columns}
          data={getRowCellDataMap(filteredDataList ?? [])}
          headerPaddingLeft={isViewSummary ? 20 : 0}
          containerRef={tableParams.containerRef}
          currentActiveIndex={tableParams.currentActiveIndex}
          listItemRefs={tableParams.listItemRefs}
        />
      )}
      <div className="footer-container">
        <div
          style={{
            ...globalStyles.displayFlex,
            ...globalStyles.flexRowAlCenter,
          }}
        >
          <div
            className="footer-left-content"
            style={theme.fontConfig.semiBold}
          >
            {selectedIds?.length > 0
              ? `${selectedIds?.length} Products Selected`
              : `${selectedCartIds?.length} products added to cart`}
          </div>
        </div>

        {selectedIds?.length > 0 ? (
          <div className="add-to-cart-container">
            <div
              className="cancel-button"
              onClick={() => {
                setSelectedIds([]);
              }}
            >
              <CustomSvg
                svg={SHARED_SVGS.RejectCross}
                colors={{
                  fill: '#44546F',
                }}
                height={16}
                width={16}
              />
              <p className="cancel-text" style={theme.fontConfig.semiBold}>
                Cancel
              </p>
            </div>
            <div
              className="add-to-cart-button"
              style={theme.fontConfig.semiBold}
              onClick={() => {
                postAddToCartItems();
              }}
            >
              Add To Cart
              <Icon
                type={'font-awesome'}
                name={'arrow-circle-right'}
                color={'white'}
                size={16}
                style={{ marginLeft: 8, marginTop: 3 }}
              />
            </div>
          </div>
        ) : (
          <div className="proceed-to-order-container">
            {isViewSummary && (
              <div
                className="cancel-button"
                onClick={() => {
                  setIsViewSummary(false);
                }}
              >
                <CustomSvg
                  svg={SHARED_SVGS.RejectCross}
                  colors={{
                    fill: '#44546F',
                  }}
                  height={16}
                  width={16}
                />
                <p className="cancel-text" style={theme.fontConfig.semiBold}>
                  Cancel
                </p>
              </div>
            )}

            <div
              className="proceed-to-order-button"
              style={{
                ...theme.fontConfig.semiBold,
                backgroundColor:
                  selectedCartIds?.length > 0 ? '#32A7E8' : '#999',
                cursor: selectedCartIds?.length > 0 ? 'pointer' : 'default',
              }}
              onClick={() => {
                if (isViewSummary) {
                  checkout();
                  setIsViewSummary(false);
                } else {
                  selectedCartIds?.length > 0 && setIsViewSummary(true);
                }
              }}
            >
              {isViewSummary ? 'Create Order' : 'View Summary'}
            </div>
          </div>
        )}
      </div>
    </>
  );
};
