import React, { useContext, useEffect, useMemo, useRef, useState } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { LoadingSpinner, SVGS } from '@zonofi/zono-money-design-system';
import { WEBROUTES, useAppSelector } from '@zonofi/zono-money-helpers';
import {
  CatalogListData,
  CatalogueOrderSummary,
  CategoryFilterItem,
  LineInOrder,
  getCustomerInvite,
  useAddItemToActiveOrderMutation,
  useEditOrderMutation,
  useGetProductsMutation,
  useLazyGetCampaignDetailsQuery,
  useLazyListCartQuery,
} from '@zonofi/zono-money-store';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import './catalogue-screen.scss';
import {
  CampaignCatalogue,
  ProductCatalogue,
} from '@zonofi/zono-money-whatsapp-stack';
import { elementInViewport } from '@zonofi/common';

export const CatalogueScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();
  const location = useLocation();
  const params = useParams();
  const lastItemRef = useRef<null | HTMLDivElement>(null);

  const isCatalogue = location?.pathname?.includes('catalogue');
  const isPriceList = location?.pathname?.includes('pricelist');
  const { campaignId, pricelistId } = params;
  const inviteData = useAppSelector(getCustomerInvite);
  const workspaceId = inviteData?.seller?.workspaceId;
  const customerId = inviteData?.inviteId;

  const [getCampaignDetails, getCampaignDetailsResponse] =
    useLazyGetCampaignDetailsQuery();
  const [addToCartAPI, addToCartAPIResponse] =
    useAddItemToActiveOrderMutation();
  const [editOrder, editOrderResponse] = useEditOrderMutation();
  const [getCartAPI, getCartAPIResponse] = useLazyListCartQuery();
  const [listProductsAPI, listProductsAPIResponse] = useGetProductsMutation();

  const [error, setError] = useState({
    show: false,
    code: null,
    message: null,
  });
  const [listData, setListData] = useState<CatalogListData[]>([]);
  const [orderSummary, setOrderSummary] = useState<CatalogueOrderSummary>({
    orderId: undefined,
    skuCount: undefined,
    totalQuantity: undefined,
  });
  const [pageNo, setPageNo] = useState(1);
  const [categories, setCategories] = useState<CategoryFilterItem[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<
    CategoryFilterItem[]
  >([]);

  const getName = (name: string) => {
    let words = name.split(' ');
    return words.map((word) => word.charAt(0).toUpperCase()).join('');
  };

  const onIncrement = (lineInOrder: LineInOrder) => {
    editOrder({
      workspaceId,
      customerId,
      body: {
        customerId,
        lines: [
          {
            quantity: (lineInOrder?.quantity + 1).toString(),
            productVariantId: lineInOrder?.productVariantId,
            operator: 'add',
          },
        ],
        orderId: lineInOrder?.orderId?.toString(),
      },
    });
  };

  const onDecrement = (lineInOrder: LineInOrder) => {
    editOrder({
      workspaceId,
      customerId,
      body: {
        customerId,
        lines: [
          {
            quantity: (lineInOrder?.quantity - 1).toString(),
            productVariantId: lineInOrder?.productVariantId,
            operator: 'minus',
          },
        ],
        orderId: lineInOrder?.orderId?.toString(),
      },
    });
  };

  const onAddToCart = (item: CatalogListData) => {
    addToCartAPI({
      sellerWorkspaceId: workspaceId,
      customerId,
      lines: [
        {
          productVariantId: item?.productVariantId,
          quantity: item?.minOrderQty,
        },
      ],
    });
  };

  const onClickCategory = (item: CategoryFilterItem) => {
    setSelectedCategories((prevState) => {
      let temp = [...prevState];

      const index = temp.findIndex(
        (obj) => obj?.categoryId === item?.categoryId
      );
      if (index === -1) {
        temp.push(item);
      } else {
        temp.splice(index, 1);
      }
      return temp;
    });
  };

  const btnDisabled = useMemo(() => {
    return (
      addToCartAPIResponse?.isLoading ||
      getCartAPIResponse?.isLoading ||
      editOrderResponse?.isLoading
    );
  }, [addToCartAPIResponse, getCartAPIResponse, editOrderResponse]);

  useEffect(() => {
    if (pricelistId) {
      console.log('pricelistId: ', pricelistId);
    }
  }, [pricelistId]);

  useEffect(() => {
    if (campaignId) {
      getCampaignDetails({
        workspaceId,
        campaignId,
        params: {
          customerId,
          sellerWorkspaceId: workspaceId,
        },
      });
    }
  }, [campaignId]);

  useEffect(() => {
    if (isCatalogue) {
      if (
        pageNo !== 1 &&
        listProductsAPIResponse?.data?.endRecord >
          listProductsAPIResponse?.data?.total
      ) {
        return;
      }
      listProductsAPI({
        workspaceId,
        params: {
          customerId,
          pageNo: pageNo,
          pageSize: 20,
        },
        body: {
          sortDirection: 'ASC',
          includeCategoryCodesList: true,
          categoryCodes: selectedCategories?.map((i) => i?.categoryCode),
        },
      });
    }
  }, [isCatalogue, pageNo, selectedCategories]);

  useEffect(() => {
    if (addToCartAPIResponse?.isSuccess || editOrderResponse?.isSuccess) {
      getCartAPI({
        workspaceId,
        body: {
          customerId,
          includeActiveOrders: true,
          includeSummary: false,
        },
      });
    }
  }, [addToCartAPIResponse, editOrderResponse]);

  useEffect(() => {
    if (getCampaignDetailsResponse?.isSuccess) {
      getCartAPI({
        workspaceId,
        body: {
          customerId,
          includeActiveOrders: true,
          includeSummary: false,
        },
      });
      setListData(
        getCampaignDetailsResponse?.data?.data?.productVariants?.map((item) => {
          return {
            name: item?.translations?.[0]?.name,
            productVariantId: item?.productVariantAttribute?.productVariantId,
            sku: item?.sku,
            minOrderQty: item?.productVariantAttribute?.minOrderQty,
            isAddedToCart: false,
            addedQty: null,
            lineInOrder: undefined,
          };
        })
      );
    } else if (getCampaignDetailsResponse?.isError) {
      console.log('error: ', getCampaignDetailsResponse?.error);
      if (getCampaignDetailsResponse?.error) {
        setError({
          show: true,
          code: (getCampaignDetailsResponse?.error as any)?.status ?? 500,
          message:
            (getCampaignDetailsResponse?.error as any)?.data?.message
              ?.message ?? 'Something went wrong!',
        });
      }
    }
  }, [getCampaignDetailsResponse]);

  useEffect(() => {
    if (getCartAPIResponse) {
      if (getCartAPIResponse?.isSuccess) {
        const manualOrder = getCartAPIResponse?.data?.files?.filter(
          (i) => i?.importSource === 'manual'
        )?.[0];
        if (manualOrder && manualOrder?.lines?.length !== 0) {
          setOrderSummary({
            orderId: manualOrder?.lines?.[0]?.orderId,
            skuCount: manualOrder?.skuCount,
            totalQuantity: manualOrder?.totalItemsCount,
          });
          setListData((prevState) => {
            return prevState?.map((item) => {
              let isAddedToCart = false;
              let addedQty = 0;
              let lineInOrder: LineInOrder = null;
              isAddedToCart =
                manualOrder?.lines?.filter(
                  (line) =>
                    item?.productVariantId === line?.product?.productVariantId
                )?.length !== 0;
              if (isAddedToCart) {
                let selectedOrder = manualOrder?.lines?.filter(
                  (line) =>
                    item?.productVariantId === line?.product?.productVariantId
                )?.[0];
                addedQty = selectedOrder?.quantity;
                lineInOrder = {
                  quantity: selectedOrder?.quantity,
                  orderId: selectedOrder?.orderId,
                  productVariantId: selectedOrder?.product?.productVariantId,
                };
              }
              return {
                ...item,
                isAddedToCart: isAddedToCart,
                addedQty: addedQty,
                lineInOrder: lineInOrder,
              };
            });
          });
        }
      }
    }
  }, [getCartAPIResponse]);

  useEffect(() => {
    if (listProductsAPIResponse?.isSuccess) {
      setCategories(listProductsAPIResponse?.data?.categoryCodes);
      const productsToAdd: CatalogListData[] =
        listProductsAPIResponse?.data?.products?.map((item) => {
          const product = item?.productVariants?.[0];
          return {
            name: product?.name,
            productVariantId: product?.productVariantId,
            sku: product?.sku,
            minOrderQty: product?.minOrderQty,
            pts: product?.price,
            ptr: product?.PTR,
            margin: product?.PTR - product?.price,
            isAddedToCart: false,
            addedQty: null,
            lineInOrder: undefined,
          };
        });
      if (selectedCategories?.length === 0) {
        setListData((prevState) => {
          return [...prevState, ...productsToAdd];
        });
      } else {
        setListData((prevState) => {
          return [...productsToAdd];
        });
      }
      getCartAPI({
        workspaceId,
        body: {
          customerId,
          includeActiveOrders: true,
          includeSummary: false,
        },
      });
    } else if (listProductsAPIResponse?.isError) {
      console.log('error: ', listProductsAPIResponse?.error);
      if (listProductsAPIResponse?.error) {
        setError({
          show: true,
          code: (listProductsAPIResponse?.error as any)?.status ?? 500,
          message:
            (listProductsAPIResponse?.error as any)?.data?.message?.message ??
            'Something went wrong!',
        });
      }
    }
  }, [listProductsAPIResponse]);

  const onScroll = () => {
    if (lastItemRef && lastItemRef?.current) {
      const reachedBottom = elementInViewport(lastItemRef?.current);
      if (
        reachedBottom &&
        !listProductsAPIResponse?.isLoading &&
        !getCartAPIResponse?.isLoading
      ) {
        console.log('reached');
        setPageNo(pageNo + 1);
      }
    }
  };

  return (
    <div
      className="catalogue_screen"
      style={{ background: '#F1F2F4', ...theme.fontConfig.regular }}
    >
      {/* header section start  */}
      <div className="catalogue_header_section">
        <div className="left_sec">
          <div>
            <div
              className="leftname"
              style={{ ...theme.fontConfig.condensedSemiBold }}
            >
              {getName(inviteData?.buyer?.name)}
            </div>
          </div>
          <div className="head_name">
            <h3 style={{ ...theme.fontConfig.condensedSemiBold }}>
              {inviteData?.buyer?.name}
            </h3>
            <span className="catalogue">
              {isCatalogue
                ? 'Catalogue'
                : getCampaignDetailsResponse?.data?.data?.type === 'ORDER'
                ? 'Book order for'
                : 'Get Quote for'}
              <span style={{ ...theme.fontConfig.condensedSemiBold }}>
                {` ${getCampaignDetailsResponse?.data?.data?.name || ''} `}
              </span>
              {campaignId && 'products'}
            </span>
          </div>
        </div>
        <div className="right_sec">
          <img src={SVGS.ZotokLogoGreen} />
        </div>
      </div>
      {/* header section end  */}
      {/* main section start  */}
      {categories && (
        <div className="product_categories" style={theme.fontConfig.semiBold}>
          {categories?.map((item, index) => {
            const isSelected =
              selectedCategories?.filter(
                (i) => i?.categoryId === item?.categoryId
              )?.length !== 0;
            return (
              <span
                className={`product_category ${
                  isSelected && `product_category_selected`
                }`}
                onClick={() => onClickCategory(item)}
                key={index}
              >
                {item?.categoryName}
              </span>
            );
          })}
        </div>
      )}
      {error?.show && (
        <div className="catalogue_error_section">
          <h2>{error?.code}</h2>
          <span style={{ ...theme.fontConfig.semiBold }}>{error?.message}</span>
        </div>
      )}
      <div className="catalogue_main_section" onTouchMove={onScroll}>
        {/* {getCartAPIResponse?.isFetching || */}
        {getCampaignDetailsResponse?.isFetching ||
        (listProductsAPIResponse?.isLoading && pageNo === 1) ? (
          <div className="catalogue_main_section_loading">
            <LoadingSpinner />
          </div>
        ) : campaignId ? (
          <CampaignCatalogue
            listData={listData}
            btnDisabled={btnDisabled}
            onDecrement={onDecrement}
            onIncrement={onIncrement}
            onAddToCart={onAddToCart}
            campaignType={getCampaignDetailsResponse?.data?.data?.type}
          />
        ) : (
          <ProductCatalogue
            listData={listData}
            btnDisabled={btnDisabled}
            onDecrement={onDecrement}
            onIncrement={onIncrement}
            onAddToCart={onAddToCart}
          />
        )}
        <div ref={lastItemRef} />
      </div>
      {listProductsAPIResponse?.isLoading && pageNo !== 1 && (
        <div className="catalogue_loading_small">
          <LoadingSpinner size={'small'} />
        </div>
      )}
      {/* main section end  */}
      {/* footer section start */}
      {!getCartAPIResponse?.isLoading &&
        orderSummary?.skuCount &&
        orderSummary?.skuCount !== 0 && (
          <div className="catalogue_footer_sec">
            <div className="catalogue_footer_sec_list">
              <div className="left">
                <h5>{`${orderSummary?.skuCount} Items - ${orderSummary?.totalQuantity} Qty`}</h5>
              </div>
              <div
                className="right"
                onClick={() =>
                  navigate(
                    `${
                      WEBROUTES.ORDER
                    }/${orderSummary?.orderId?.toString()}?from=campaign`
                  )
                }
              >
                <span>View Summary</span>
                <img src={SVGS.LeftArrowWhite} className="right_arrow" />
              </div>
            </div>
          </div>
        )}
      {/* footer section end */}
    </div>
  );
};
