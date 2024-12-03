import {
  useGetIsUserPermitted,
  useReactTableCell,
} from '@zonofi/seller-utilities';
import { productsList } from '../configs/products';
import {
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useGetCampaignProductsMutation,
  Product,
  SchemeTypes,
  CategoryFilterItem,
  ProductVariants,
  useRemoveProductFromCampaignMutation,
  dispatch,
  updateSearchKey,
  getSearchActiveScreen,
  getSelectedFilterIds,
  getAppliedFilters,
  ListInputItemOptions,
  StringInputItemOptions,
  MultiToastType,
  updateActionToastData,
  actionToastContent,
  ColumnKey,
  ColumnConfig,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';
import { debounce, remove } from 'lodash';
import { useSearchParams } from 'react-router-dom';
import {
  CustomPopUp,
  CustomSvg,
  SHARED_SVGS,
  colors,
  Tag,
  getTagItem,
} from '@zonofi/shared';
import { getFormattedAmount, titleTruncate } from '@zonofi/common';
import React from 'react';
import { GetString } from '@zonofi/zo-components';
import _ from 'lodash';
import { OfferTooltip } from '@zonofi/seller-design-system';
import { SVGS } from '@zonofi/commerce-design-system';
import Icon from 'react-native-easy-icon';
interface ProductsListProps {
  setWarningModal: React.Dispatch<
    React.SetStateAction<{
      open: boolean;
      heading: string;
      description: string;
      onClick: () => void;
    }>
  >;
}

export const useProductsList = (props: ProductsListProps) => {
  const { setWarningModal } = props;
  const workspace = useAppSelector(getWorkspace);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [fetchCampaignProduct, campaignProductsResponse] =
    useGetCampaignProductsMutation();
  const [fetchProdctFilters, productFiltersResponse] =
    useGetCampaignProductsMutation();
  const [params] = useSearchParams();
  const [selectedCategoryId, setSelectedCategoryId] = useState<number>();
  const [removeProductFromCampaign, removeProductFromCampaignResponse] =
    useRemoveProductFromCampaignMutation();
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);

  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const campaignId = params?.get('id') || '';

  const skuCode =
    appliedFilters?.stringInputItem &&
    appliedFilters?.stringInputItem[StringInputItemOptions.skuCode];

  const getProductList = (searchKey?: string) => {
    const categoryCodes = getSelectedIds(ListInputItemOptions.categories) ?? [];
    const divisionIds = getSelectedIds(ListInputItemOptions.divisions) ?? [];
    fetchCampaignProduct({
      campaignId,
      ...(searchKey ? { searchKey } : {}),
      workspaceId: workspace.id,
      pageNo: pageNo,
      pageSize,
      ...(categoryCodes?.length > 0 ? { categoryCodes } : {}),
      ...(divisionIds?.length > 0 ? { divisionIds } : {}),
      sellerWorkspaceId: workspace.id,
    });
  };

  const removeProduct = (productVariantIds: number[]) => {
    removeProductFromCampaign({
      campaignId,
      sellerWorkspaceId: workspace.id,
      productVariantIds,
    });
  };

  useEffect(() => {
    getProductList();
  }, [pageNo, pageSize, appliedFilters]);

  useEffect(() => {
    fetchProdctFilters({
      campaignId,
      workspaceId: workspace.id,
      sellerWorkspaceId: workspace.id,
    });
  }, []);

  useEffect(() => {
    if (skuCode && skuCode?.length > 1) {
      getProductList(skuCode);
    }
  }, [skuCode]);

  const divisions = productFiltersResponse?.data?.data?.divisionSummary?.map(
    (x) => ({
      id: x?.divisionId,
      text: x?.name,
    })
  );
  const categories = productFiltersResponse?.data?.data?.categoryCodes?.map(
    (x) => ({
      id: x?.categoryCode,
      text: x?.categoryName,
    })
  );

  const listInputItems = [
    {
      key: ListInputItemOptions.divisions,
      showDropdown: true,
      expanded: false,
      multiSelection: true,
      textWithImage: false,
      options: divisions,
      label: 'DIVISIONS',
    },
    {
      key: ListInputItemOptions.categories,
      showDropdown: true,
      expanded: false,
      multiSelection: true,
      textWithImage: false,
      options: categories,
      label: 'CATEGORIES',
    },
  ];

  const textInputsItems = [
    {
      key: StringInputItemOptions.skuCode,
      label: 'SKU Code',
      placeholderText: 'Enter',
    },
  ];

  useEffect(() => {
    if (
      searchKey &&
      searchKey?.length > 1 &&
      activeSearchScreen === 'campaignProducts'
    ) {
      getProductList(searchKey);
    } else if (
      activeSearchScreen === 'campaignProducts' ||
      searchKey?.length === 0
    ) {
      getProductList();
    }
  }, [searchKey]);

  useEffect(() => {
    if (removeProductFromCampaignResponse?.isSuccess) {
      const actionToastContentData = actionToastContent({
        actionPerformed: 'deleted',
        entity: 'products',
      });
      dispatch(
        updateActionToastData({
          visibility: true,
          title: actionToastContentData.title,
          description: actionToastContentData.description,
          type: MultiToastType.SUCCESS,
        })
      );
      getProductList();
    }
  }, [removeProductFromCampaignResponse]);

  const getTag = (text: string, image: string, index: number) => {
    return (
      <Tag
        key={index}
        variant="small"
        style={{
          text: '#8C8C8C',
          borderColor: colors.gray.color,
          backgroundColor: '#fff',
          borderRadius: 4,
        }}
        label={text}
        iconLeft={
          <img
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

  const renderItems = (
    itemsList: CategoryFilterItem[],
    item: ProductVariants,
    key: string,
    truncate: number,
    maxLimit: number
  ) => {
    let limit = maxLimit;
    if (item?.id === selectedCategoryId) {
      limit = itemsList?.length;
    }
    return (
      <div>
        {itemsList?.length > 0 ? (
          <div
            style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
            }}
          >
            {itemsList && (
              <div
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: 200,
                }}
              >
                <div
                  style={{
                    alignItems: 'center',
                    flexDirection: 'row',
                    width: 'auto',
                  }}
                >
                  <div
                    style={{
                      flexDirection: 'row',
                      height: 'auto',
                      flexWrap: 'wrap',
                      width: 'auto',
                      maxWidth: 200,
                    }}
                  >
                    {itemsList
                      ?.slice(0, limit)
                      .map(
                        (item: any) =>
                          item &&
                          getTagItem(
                            item[key],
                            truncate,
                            false,
                            false,
                            () => null
                          )
                      )}
                  </div>
                  {itemsList?.length > maxLimit && (
                    <div
                      onClick={() => {
                        setSelectedCategoryId(
                          selectedCategoryId === item?.id ? 0 : item?.id
                        );
                      }}
                      style={{
                        minWidth: 25,
                        justifyContent: 'center',
                        alignItems: 'center',
                      }}
                    >
                      {selectedCategoryId === item?.id ? (
                        <Icon
                          type={'antdesign'}
                          name={'caretup'}
                          size={14}
                          color={'#A7C7EC'}
                          style={{ marginLeft: -15, zIndex: 58597 }}
                        />
                      ) : (
                        <div
                          style={{
                            borderColor: 'transparent',
                            borderStyle: 'solid',
                            borderWidth: 1,
                            borderRadius: 4,
                            backgroundColor: '#4481B41A',
                            width: 'max-content',
                          }}
                        >
                          <GetString
                            text={`+ ${itemsList?.length - maxLimit}`}
                            fontStyle="regular"
                            fontSize="13px"
                            fontColor="#8C8C8C"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
          <GetString
            text={'-'}
            fontStyle="regular"
            fontSize="16px"
            fontColor="#8C8C8C"
          />
        )}
      </div>
    );
  };

  const selectedData =
    campaignProductsResponse?.data?.data?.products?.map(
      (x) => x?.productVariants[0]?.id
    ) ?? [];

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

  const getTableData = (data: Product[]) => {
    return data?.map((item) => {
      const product = item.productVariants?.[0];

      const allOffers = [
        ...(product?.promotions ?? []),
        ...(product?.collections ?? []),
      ];

      const additionalOffers = allOffers.slice(2);

      return {
        skuCode: {
          title: product?.sku ?? '<Not-Available>',
          image: (
            <div
              onClick={() => {
                if (selectedIds?.includes(product?.id)) {
                  setSelectedIds(selectedIds?.filter((x) => x !== product?.id));
                } else {
                  setSelectedIds([...selectedIds, product?.id]);
                }
              }}
              style={{
                paddingRight: 20,
                paddingLeft: 5,
                cursor: 'pointer',
              }}
            >
              <img
                src={
                  selectedIds?.includes(product?.id)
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
          textOverflowLimit: 20,
        },

        productTitle: [
          product?.name && !_.isEmpty(product?.name) ? (
            product?.name?.length < 30 ? (
              <GetString
                text={product?.name}
                fontStyle="regular"
                fontSize="14px"
                fontColor="#8C8C8C"
              />
            ) : (
              <div style={{ flexDirection: 'row', alignItems: 'center' }}>
                <CustomPopUp
                  icon={
                    <GetString
                      text={titleTruncate(product.name ?? '-', 20)}
                      fontStyle="regular"
                      fontSize="14px"
                      fontColor="#8C8C8C"
                    />
                  }
                  arrow={true}
                  color={'#9399B0'}
                  event={'hover'}
                  content={
                    <GetString
                      text={titleTruncate(product.name ?? '-', 20)}
                      fontStyle="regular"
                      fontSize="14px"
                      fontColor="#fff"
                    />
                  }
                  padding={'10px'}
                  border={{
                    borderRadius: 3,
                  }}
                />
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
                    ? getTag('Special Product', SVGS.Special, index)
                    : item?.toLowerCase() === 'new'
                    ? getTag(
                        item,
                        item?.toLowerCase() === 'new' ? SVGS.New : SVGS.Folder,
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
                    <GetString
                      text={`+ ${additionalOffers.length}`}
                      fontStyle="regular"
                      fontSize="14px"
                      fontColor="#8C8C8C"
                      style={{ cursor: 'pointer' }}
                    />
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
                            item === 'New' ? SVGS.New : SVGS.Folder,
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
        categories: (
          <div
            style={{
              maxWidth: 200,
              flexDirection: 'row',
              justifyContent: 'flex-start',
              alignItems: 'center',
            }}
          >
            {renderItems(
              product?.categories ?? [],
              product,
              'categoryName',
              20,
              2
            )}
          </div>
        ),
        price: product?.price ? (product?.price / 100)?.toFixed(0) : '-',
        totalOrders: item?.totalOrders,
        totalQty: item?.totalQuantity ?? '-',
        totalOrderValue: item?.totalOrderValue
          ? getFormattedAmount(item?.totalOrderValue)
          : '-',
        actions: (
          <div
            style={{ cursor: 'pointer' }}
            onClick={() => {
              setWarningModal({
                open: true,
                heading: `Delete Product`,
                description: `${product?.name} product will be removed from the campaign`,
                onClick: () => {
                  removeProduct([product?.id]);
                },
              });
            }}
          >
            <CustomSvg
              svg={SHARED_SVGS?.DeleteIconComponent}
              colors={{
                fill: '#DD360C',
              }}
              height={20}
              width={20}
            />
          </div>
        ),
      };
    });
  };

  const isUserPermittedToEditCampaign = useGetIsUserPermitted([
    'campaign_write',
  ]);

  const getFilteredProductsList = () => {
    const filteredList = { ...productsList };
    if (!isUserPermittedToEditCampaign) {
      delete filteredList.actions;
    }
    return filteredList;
  };

  const columns = useReactTableCell(
    getFilteredProductsList() as Record<ColumnKey, ColumnConfig>,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );
  const handleKeyEnter = () => {};

  const productsdata = {
    columns,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
    startRecord: campaignProductsResponse?.data?.data?.startRecord ?? 1,
    endRecord: campaignProductsResponse?.data?.data?.endRecord ?? 20,
    totalRecords: campaignProductsResponse?.data?.data?.total ?? 0,
    columnData: getTableData(
      campaignProductsResponse?.data?.data?.products ?? []
    ),
    isLoading: campaignProductsResponse?.isLoading,
    isError: campaignProductsResponse?.isError,
    onCancelSearch: () => dispatch(updateSearchKey('')),
    handleKeyEnter,
    productIds:
      campaignProductsResponse?.data?.data?.products?.map((x) =>
        x?.productVariants?.[0]?.id?.toString()
      ) ?? [],
    getProductList,
    selectedIds,
    setSelectedIds,
    removeProduct,
    listInputItems,
    textInputsItems,
    isSuccess: removeProductFromCampaignResponse?.isSuccess,
  };
  return {
    productsdata,
  };
};
