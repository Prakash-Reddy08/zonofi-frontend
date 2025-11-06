import {
  getAppliedFilters,
  getPrincipalWorkspaceDetails,
  getSearchKey,
  getSelectedFilterIds,
  getWorkspaceId,
  ListInputItemOptions,
  ProductVariants,
  StringInputItemOptions,
  useAppSelector,
  useGetProductsListMutation,
  ColumnConfig,
  DeleteStatusEnum,
  useLazyDataFlushQuery,
  updateSearchKey,
  dispatch,
} from '@zonofi/seller-rtk-store';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { SHARED_SVGS } from '@zonofi/shared';
import React, { useState, useEffect } from 'react';
import { ProductTitleWithImage } from '../../product-title-with-image/product-title-with-image';
import { getFormattedAmount } from '@zonofi/common';
import _ from 'lodash';
import { triggerToastMessage } from '../../trigger-toast-msg/triggr-toast-msg';

interface useIndividualProductsDeletionProps {
  type: DeleteStatusEnum;
}

export const useIndividualProductsDeletionProps = ({
  type,
}: useIndividualProductsDeletionProps) => {
  const [productpageNo, setProductsetPageNo] = useState<number>(1);
  const [productpageSize, setProductPageSize] = useState<number>(10);
  const searchKey = useAppSelector(getSearchKey);
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const salesView = selectedPrincipal?.type === 'S';
  const [productsData, setProductsData] = useState<ProductVariants[]>([]);
  const [selectedProductVariants, setSelectedProductVariants] = useState<
    ProductVariants[]
  >([]);
  const [showSelect, setShowSelect] = useState<boolean>(false);

  const [deleteProducts, deleteProductResponse] = useLazyDataFlushQuery();

  const appliedFilters = useAppSelector(getAppliedFilters);
  const [filtersSkuCode, setFilterSkuCode] = useState('');
  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchProducts, productsResponse] = useGetProductsListMutation();

  const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

  const getData = (
    filter: {
      inventoryFilter: string;
      stockFilter: string;
      divisionIds: string[];
      categoryCodes: string[];
      cfaIds?: string[];
      statusFilter: string;
      collectionIds: string[];
    },
    composition: string
  ) => {
    const checkNewFilters =
      filter?.inventoryFilter === '' &&
      filter?.stockFilter === '' &&
      composition === '';
    if (checkNewFilters) {
      salesView
        ? fetchProducts({
            workspaceId: workspaceId,
            params: {
              pageNo: productpageNo,
              pageSize: productpageSize,
            },
            body: {
              searchKey: searchKey,
              includeFacets: true,
              includeDivisions: true,
              includeCfas: true,
              includeCategoryCodesList: true,
              skuCode: filtersSkuCode,
              groupByProduct: true,
              ...filter,
            },
            dispatchFilter:
              _.isEmpty(filter?.divisionIds) && _.isEmpty(filter?.cfaIds),
          })
        : fetchProducts({
            workspaceId: selectedPrincipal?.sellerId || workspaceId,
            params: {
              pageNo: productpageNo,
              pageSize: productpageSize,
              customerId: selectedPrincipal?.inviteId,
            },
            body: {
              searchKey: searchKey,
              includeFacets: true,
              includeDivisions: true,
              includeCategoryCodesList: true,
              includeCfas: true,
              skuCode: filtersSkuCode,
              groupByProduct: true,
              ...filter,
            },
            dispatchFilter:
              _.isEmpty(filter?.divisionIds) && _.isEmpty(filter?.cfaIds),
          });
    } else {
      setProductsData([]);
    }
  };
  useEffect(() => {
    if (deleteProductResponse?.isSuccess) {
      triggerToastMessage({
        message: `${selectedProductVariants?.length} Products deleted scuccessfully`,
        type: 'success',
      });
      setSelectedProductVariants([]);
    } else if (deleteProductResponse?.isError) {
      triggerToastMessage({
        message: `Products deletion failed`,
        type: 'error',
      });
    }
  }, [deleteProductResponse]);

  const onDeleteProducts = () => {
    const paramsPayload = {
      type: 'SELECTIVEPRODUCTS',
      sellerWorkspaceId: workspaceId,
    };
    deleteProducts({
      body: {
        productVariantIds:
          selectedProductVariants.map((item) => (item?.id ?? '')?.toString()) ??
          [],
      },
      params: paramsPayload,
    });
    dispatch(updateSearchKey(''));
  };

  const productDeleteConfig: Record<any, ColumnConfig> = {
    productTitle: {
      name: 'Product Title',
      isCheckboxField:
        type === DeleteStatusEnum.INDIVIDUALPRODUCT ? true : false,
      field: 'checkboxNavigate',
    },
    moq: {
      name: 'MOQ',
    },
    price: {
      name: 'Price',
    },
  };

  const checkboxData = {
    checkboxIcon: (() => {
      const currentPageVariants = productsData || [];

      if (!selectedProductVariants.length) {
        return SHARED_SVGS.CheckBoxDefault;
      }

      const currentPageSelectedCount = currentPageVariants.filter((variant) =>
        selectedProductVariants.some((sel) => sel.id === variant.id)
      ).length;

      if (currentPageSelectedCount === 0) {
        return SHARED_SVGS.CheckBoxDefault;
      }

      if (currentPageSelectedCount === currentPageVariants.length) {
        return SHARED_SVGS.CheckBoxZonoBlue;
      }

      return SHARED_SVGS.Neutral;
    })(),

    handleCheckboxClick: () => {
      const currentPageVariants = productsData || [];

      const allSelected = currentPageVariants.every((variant) =>
        selectedProductVariants.some((sel) => sel.id === variant.id)
      );

      if (allSelected) {
        // Unselect variants of current page
        const updatedList = selectedProductVariants.filter(
          (sel) => !currentPageVariants.some((variant) => variant.id === sel.id)
        );
        setSelectedProductVariants(updatedList);
      } else {
        // Select all variants of current page (avoid duplicates)
        const combined = [...selectedProductVariants, ...currentPageVariants];
        const unique = Array.from(
          new Map(combined.map((v) => [v.id, v])).values()
        );
        setSelectedProductVariants(unique);
      }
    },
  };

  const productColumn = useReactTableCell(
    productDeleteConfig,
    () => {},
    '',
    () => {},
    '',
    () => {},
    checkboxData
  );

  const getProductListData = () => {
    const filterProductsList =
      type === DeleteStatusEnum.INDIVIDUALPRODUCT && !showSelect
        ? productsData
        : selectedProductVariants;
    return filterProductsList?.map((item, index) => {
      return {
        productTitle: {
          title: (
            <ProductTitleWithImage
              product={item}
              onClick={() => {}}
              noAction={true}
            />
          ),
          image: type === DeleteStatusEnum.INDIVIDUALPRODUCT && (
            <div
              onClick={() => {
                const isSelected = selectedProductVariants.some(
                  (v) => v.id === item?.id
                );
                if (isSelected) {
                  // Remove from selectedProductVariants
                  setSelectedProductVariants((prev) =>
                    prev.filter((v) => v.id !== item?.id)
                  );
                } else {
                  // Add to selectedProductVariants
                  setSelectedProductVariants((prev) => [...prev, item]);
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
                  selectedProductVariants?.some((v) => v.id === item.id)
                    ? SHARED_SVGS.CheckBoxBlueSVG
                    : SHARED_SVGS.UncheckedBox
                }
                width={'15px'}
                height={'15px'}
                style={{
                  paddingLeft: '4px',
                  paddingRight: '12px',
                  cursor: selectedProductVariants?.some((v) => v.id === item.id)
                    ? 'default'
                    : 'pointer',
                }}
              />
            </div>
          ),
        },
        moq: item?.minOrderQty ?? '-',
        price: item?.price ? getFormattedAmount(item?.price ?? 0) : '-',
      };
    });
  };

  const getProducts = () => {
    const selectedFilters =
      appliedFilters?.listInputItem &&
      Object.entries(appliedFilters?.listInputItem);
    let composition = '';
    if (appliedFilters) {
      composition = appliedFilters?.stringInputItem
        ? appliedFilters?.stringInputItem[StringInputItemOptions.composition] ||
          ''
        : '';
      const skuCode = appliedFilters?.stringInputItem
        ? appliedFilters?.stringInputItem[StringInputItemOptions.skuCode]
        : '';
      setFilterSkuCode(skuCode);
    }
    if (selectedFilters) {
      let temp: any[] = [];
      let selectedDivisions: any[] = [];
      let selectedStatus: any = [];
      let selectedCollections: any = [];
      let selectedInventories: any[] = [];
      let selectedStocks: any[] = [];
      let selectedCFAs: any[] = [];
      let selectedSchemes: any[] = [];

      const findDiv = selectedFilters.find((x) => x[0] === 'Divisions');
      const findCFA = selectedFilters.find((x) => x[0] === 'CFAs');
      const findStatus = selectedFilters.find((x) => x[0] === 'Status ');
      const findCollections = selectedFilters.find(
        (x) => x[0] === 'Collections'
      );
      const findInventories = selectedFilters.find(
        (x) => x[0] === 'CFA Inventory'
      );
      const findStocks = selectedFilters.find((x) => x[0] === 'Stock Level');
      const findSchemes = selectedFilters.find((x) => x[0] === 'Scheme Type');
      selectedDivisions = !_.isUndefined(findDiv) ? findDiv[1] : [];
      selectedCFAs = !_.isUndefined(findCFA) ? findCFA[1] : [];

      selectedStatus = !_.isUndefined(findStatus) ? findStatus[1] : [];
      selectedCollections = !_.isUndefined(findCollections)
        ? findCollections[1]
        : [];
      selectedInventories = !_.isUndefined(findInventories)
        ? findInventories[1]
        : [];
      selectedStocks = !_.isUndefined(findStocks) ? findStocks[1] : [];
      selectedSchemes = !_.isUndefined(findSchemes) ? findSchemes[1] : [];
      selectedFilters
        ?.filter(
          (x) =>
            x[0] !== 'Divisions' &&
            'Status ' &&
            'Category' &&
            'CFA Inventory' &&
            'Stock Level' &&
            'CFAs'
        )
        ?.map((x) => (temp = [...temp, ...x[1]]));
      const collections = selectedCollections
        ?.filter((x) => x.selected)
        ?.map((x) => x.id);
      const finalCollections = collections?.map((x) => x?.toString());

      const filterResult = {
        statusFilter: selectedStatus
          ?.filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        inventoryFilter: selectedInventories
          ?.filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        stockFilter: selectedStocks
          ?.filter((x) => x.selected)
          .map((x) => x.id)
          .toString(),
        divisionIds: selectedDivisions
          ?.filter((x) => x.selected)
          .map((x) => x.id),
        categoryCodes: getSelectedIds(ListInputItemOptions.categories),
        segmentIds: getSelectedIds(ListInputItemOptions.ProductSegments),
        cfaIds: selectedCFAs?.filter((x) => x.selected).map((x) => x.id),
        schemeType: selectedSchemes
          ?.filter((x) => x.selected)
          .map((x) => {
            if (x.value === 'Free Product') {
              return 'buy_x_get_y_free';
            } else {
              return 'product_discount';
            }
          }),

        collectionIds: finalCollections,
      };
      getData(filterResult, composition);
    } else {
      getData(
        {
          inventoryFilter: '',
          stockFilter: '',
          divisionIds: [],
          cfaIds: [],
          categoryCodes: [],
          statusFilter: '',
          collectionIds: [],
        },
        composition
      );
    }
  };
  React.useEffect(() => {
    if (type === DeleteStatusEnum.INDIVIDUALPRODUCT) {
      getProducts();
    }
  }, [
    productpageSize,
    productpageNo,
    Object.keys(appliedFilters)?.length && appliedFilters,
  ]);

  useEffect(() => {
    if (productsResponse?.isSuccess) {
      let temp: ProductVariants[] = [];
      productsResponse?.data?.products.map((item) => {
        temp = [...temp, ...item.productVariants];
      });
      setProductsData(temp);
    }
  }, [productsResponse]);

  return {
    productpageNo,
    setProductsetPageNo,
    productpageSize,
    setProductPageSize,
    getProductListData,
    getProducts,
    productColumn,
    productsResponse,
    selectedProductVariants,
    setSelectedProductVariants,
    onDeleteProducts,
    showSelect,
    setShowSelect,
  };
};
