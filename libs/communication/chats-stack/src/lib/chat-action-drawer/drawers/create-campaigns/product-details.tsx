import React, { useContext, useState, useRef, useEffect } from 'react';
import {
  ThemeContext,
  SHARED_SVGS,
  globalStyles,
  AllInclusiveTable,
  CustomPopUp,
  Tag,
  TableSkeleton,
} from '@zonofi/shared';
import {
  useAppSelector,
  getConfigByTableKey,
  useGetProductsListMutation,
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
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { COMMS_SVGS } from '../../../assets';
import { getFormattedAmount, titleTruncate } from '@zonofi/common';
import _ from 'lodash';
import {
  AppliedSmartFilterView,
  CustomHeader,
  EmptyView,
  OfferTooltip,
} from '@zonofi/seller-design-system';

interface ProductDetailsProps {
  setSelectedIds: React.Dispatch<React.SetStateAction<number[]>>;
  selectedIds: number[];
}

export const ProductDetails: React.FC<ProductDetailsProps> = ({
  setSelectedIds,
  selectedIds,
}) => {
  const { theme } = useContext(ThemeContext);
  const appliedFilters = useAppSelector(getAppliedFilters);
  const pagination = useAppSelector(getPaginationKey);
  const [fetchProducts, productsResponse] = useGetCfaProductsListMutation();
  const currentChannel = useAppSelector(getCurrentChannel);
  const [sortDirection, setSortDirection] = useState('ASC');
  const [sortBy, setSortBy] = useState('');
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const [openLock, setOpenLock] = useState({
    open: false,
    id: 0,
  });
  const searchKey = useAppSelector(getSearchKey);
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(pagination ?? 20);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const columnConfig = useAppSelector(
    getConfigByTableKey('chatActionViewProducts')
  );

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

  React.useEffect(() => {
    setPageNo(1);
  }, [Object.keys(appliedFilters)?.length && appliedFilters]);

  // const getFilteredData = (data: Product[]) => {
  //   return data?.filter(
  //     (product: Product) =>
  //       product?.productVariants?.[0]?.isActiveForOrderCfaIds?.some((x) =>
  //         product?.productVariants?.[0]?.cfas?.map((x) => x?.cfaId)?.includes(x)
  //       ) ||
  //       _.isUndefined(product?.productVariants?.[0]?.isActiveForOrderCfaIds)
  //   );
  // };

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
      } else {
        selectedData && setSelectedIds([...selectedIds, ...selectedData]);
      }
    },
  };

  const onSelectPage = (pageSize: number) => {
    dispatch(updatePaginationKey(pageSize));
    setPageSize(pageSize);
    setPageNo(1);
  };

  const renderProductListHeader = () => (
    <div className="product-list-header">
      <CustomHeader
        left={['heading']}
        right={['search', 'filter', 'break', 'pagination']}
        heading={{
          text: 'Products list',
          fontSize: 16,
        }}
        subHeading={{
          text: 'Search products and add to the campaign',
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

  const renderLock = (id: number) => (
    <CustomPopUp
      icon={
        <img src={SHARED_SVGS.LockIcon} alt="lock" />
        // openLock?.open && openLock?.id === id ? '#4481B4' : '#D8534E'
      }
      open={openLock?.open && openLock?.id === id}
      onOpen={() => setOpenLock({ open: true, id })}
      onClose={() => setOpenLock({ open: false, id: 0 })}
      arrow={true}
      color={'#9399B0'}
      event={'hover'}
      content={
        <div
          style={{
            color: '#fff',
            fontFamily: theme.fontConfig.regular.fontFamily,
          }}
        >
          Locked for Order
        </div>
      }
      padding={'10px'}
      border={{
        borderRadius: 3,
      }}
    />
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
      {/* {!isActiveForOrder && renderLock(id)} */}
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

  const getRowCellDataMap = (product: Product[]) => {
    return product?.map((x, index) => {
      const product = x?.productVariants?.[0];
      const promotion = product?.promotions && product?.promotions?.[0];

      let allOffers = [
        ...(product?.promotions ?? []),
        ...(product?.collections ?? []),
      ];

      if (product?.isSpecial) {
        allOffers = ['isSpecial', ...allOffers];
      }

      const additionalOffers = allOffers?.slice(2);

      //@ts-ignore
      const disc = Number(product?.promotions[0]?.discount);
      //@ts-ignore
      const discType = product?.promotions[0]?.promotionType;
      const cfaIds = product?.cfas ? product?.cfas?.map((x) => x?.cfaId) : [];
      const isActiveForOrder = product?.isActiveForOrderCfaIds
        ? product?.isActiveForOrderCfaIds?.some((x) => cfaIds?.includes(x))
        : true;

      //  let discountedPrice;
      //  if (disc) {
      //    const orgPrice = product?.price / 100;
      //    const discAmt = (orgPrice / 100) * disc;
      //    discountedPrice = orgPrice - discAmt;
      //  }
      return {
        id: product?.id,
        skuCode: {
          title: product.sku,
          image: (
            <div
              onClick={() => {
                if (selectedIds?.includes(product?.productVariantId)) {
                  setSelectedIds(
                    selectedIds.filter((x) => x !== product?.productVariantId)
                  );
                } else {
                  setSelectedIds([...selectedIds, product?.productVariantId]);
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
                cursor: isActiveForOrder ? 'pointer' : 'default',
              }}
            >
              <img
                src={
                  // !isActiveForOrder
                  //   ? SHARED_SVGS.ChechBoxGreySVG
                  //   :
                  selectedIds?.includes(product?.productVariantId)
                    ? SHARED_SVGS.CheckBoxBlueSVG
                    : SHARED_SVGS.CheckBoxDefault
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
                      {titleTruncate(product.name ?? '-', 20)}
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
        tax: product?.taxCategory?.name ?? '-',
        moq: product?.minOrderQty,
        price: getFormattedAmount(product.price ? product.price / 100 : 0),
        margin: product?.margin ? (
          <div>
            <div style={{ color: '#24118A' }}>
              {product?.PTR &&
                getFormattedAmount((product?.PTR - product?.price) / 100)}
            </div>
            {!_.isNaN(disc) && (
              <div
                style={{
                  ...globalStyles.font12,
                  ...globalStyles.mL3,
                  opacity: 0.7,
                  textAlign: 'right',
                  color: theme.details.subheader,
                }}
              >
                {Math.ceil(
                  parseFloat(
                    product?.margin?.slice(0, product?.margin?.length - 1)
                  ) * 100
                ) /
                  100 +
                  '%'}
              </div>
            )}
          </div>
        ) : (
          '-'
        ),
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    () => {},
    checkboxData
  );
  return (
    <div className="product-list-section">
      {renderProductListHeader()}
      <AppliedSmartFilterView />
      <div className="products-list">
        {productsResponse?.isLoading ? (
          <div style={{ display: 'flex', flex: 1 }}>
            <TableSkeleton columnCount={5} />
          </div>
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
            data={getRowCellDataMap(productsResponse?.data?.products ?? [])}
            headerPaddingLeft={30}
            rowPaddingLeft={30}
          />
        )}
      </div>
    </div>
  );
};
