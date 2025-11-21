import { useReactTableCell } from '@zonofi/seller-utilities';
import { productsList } from '../configs/products';
import {
  useGetIsUserPermitted,
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
  useGetCampaignProductsMutation,
  Product,
  CategoryFilterItem,
  ProductVariants,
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
  useRemoveAllProductFromCampaignMutation,
} from '@zonofi/seller-rtk-store';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { SHARED_SVGS, colors, Tag, getTagItem } from '@zonofi/shared';
import { getFormattedAmount } from '@zonofi/common';
import React from 'react';
import { GetString } from '@zonofi/zo-components';
import _ from 'lodash';
import Icon from 'react-native-easy-icon';
import { ProductTitleWithImage } from '@zonofi/commerce-common';
import { SVGS } from '@zonofi/commerce-design-system';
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
  const [selectedAllProducts, setSelectedAllProducts] = useState(false);
  const [fetchCampaignProduct, campaignProductsResponse] =
    useGetCampaignProductsMutation();
  const [fetchProdctFilters, productFiltersResponse] =
    useGetCampaignProductsMutation();
  const [selectedCategoryId, setSelectedCategoryId] = useState<number>();
  const [removeProductFromCampaign, removeProductFromCampaignResponse] =
    useRemoveAllProductFromCampaignMutation();
  const activeSearchScreen = useAppSelector(getSearchActiveScreen);

  const appliedFilters = useAppSelector(getAppliedFilters);
  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);
  const location = useLocation();

  const campaignId = location?.pathname?.split('/')?.at(-1) || '';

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
      ...(searchKey ? { pageNo: 1 } : { pageNo: pageNo }),
      pageSize,
      ...(categoryCodes?.length > 0 ? { categoryCodes } : {}),
      ...(divisionIds?.length > 0 ? { divisionIds } : {}),
      sellerWorkspaceId: workspace.id,
    });
  };

  const removeProduct = (productVariantIds: number[]) => {
    const productFilterList: any = {};

    // Conditionally add properties to productFilterList
    if (searchKey) {
      productFilterList.searchKey = searchKey;
    }

    const categoryCodes = getSelectedIds(ListInputItemOptions.categories) ?? [];
    if (categoryCodes.length > 0) {
      productFilterList.categoryCodes = categoryCodes;
    }

    const divisionIds = getSelectedIds(ListInputItemOptions.divisions) ?? [];
    if (divisionIds.length > 0) {
      productFilterList.divisionIds = divisionIds;
    }
    removeProductFromCampaign({
      campaignId,
      sellerWorkspaceId: workspace.id,
      body: {
        productVariantIds: productVariantIds,
        ...(selectedAllProducts
          ? { isSelectAllProducts: true, productFilters: productFilterList }
          : {}),
      },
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
    setPageNo(1);
  }, [appliedFilters]);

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
      showDropdown: false,
      expanded: true,
      multiSelection: true,
      textWithImage: false,
      options: divisions,
      label: 'Divisions',
    },
    {
      key: ListInputItemOptions.categories,
      showDropdown: false,
      expanded: true,
      multiSelection: true,
      textWithImage: false,
      options: categories,
      label: 'Categories',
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
      setSelectedAllProducts(false);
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
    checkboxIcon: selectedAllProducts
      ? SVGS.Checked
      : selectedIds?.length > 0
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
      setSelectedAllProducts(false);
    },
    options: [
      {
        text: 'Select this Page',
        onClick: () => {
          setSelectedAllProducts(false);
          setSelectedIds([...selectedIds, ...selectedData]);

          // const newSelectedIds = Array.from(
          //   new Set([...(selectedIds ?? []), ...selectedData])
          // );

          // setSelectedIds(newSelectedIds ?? []);
        },
      },
      {
        text: 'Select all products',
        onClick: () => {
          setSelectedAllProducts(true);
        },
      },
    ],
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
        productTitle: {
          title: (
            <ProductTitleWithImage
              product={product}
              onClick={() => {}}
              noAction={true}
            />
          ),
          image: (
            <div
              onClick={() => {
                if (selectedAllProducts) {
                  const filterSelect = selectedData?.filter(
                    (each) => each !== product?.id
                  );
                  setSelectedIds(filterSelect ?? []);
                  setSelectedAllProducts(false);
                } else {
                  if (selectedIds?.includes(product?.id)) {
                    setSelectedIds(
                      selectedIds?.filter((x) => x !== product?.id)
                    );
                  } else {
                    setSelectedIds([...selectedIds, product?.id]);
                  }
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
                  selectedAllProducts
                    ? SHARED_SVGS.CheckBoxBlueSVG
                    : selectedIds?.includes(product?.id)
                      ? SHARED_SVGS.CheckBoxBlueSVG
                      : SHARED_SVGS.CheckBoxDefault
                }
                style={{
                  height: 16,
                  width: 16,
                }}
                alt=""
              />
            </div>
          ),
        },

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
        price: product?.price ? getFormattedAmount(product?.price) : '-',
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
                heading: `Delete ${
                  selectedAllProducts
                    ? (campaignProductsResponse?.data?.data?.total ?? 0)
                    : selectedIds?.length
                } Product`,
                description: `${product?.name} will be removed from the campaign`,
                onClick: () => {
                  removeProduct([product?.id]);
                },
              });
            }}
          >
            <SHARED_SVGS.DeleteIcon color="#DD360C" height={20} width={20} />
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
    productList: campaignProductsResponse?.data?.data?.products ?? [],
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
    selectedAllProducts,
    setSelectedAllProducts,
    isSuccess: removeProductFromCampaignResponse?.isSuccess,
  };
  return {
    productsdata,
  };
};
